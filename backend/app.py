"""سرور فروشگاه چشمک.

هم سایت استاتیک را سرو می‌کند و هم API فروشگاه را:

    python backend/app.py

آدرس پیش‌فرض: http://127.0.0.1:8000
"""

from __future__ import annotations

import json
import os
import re
import secrets
import sqlite3
from pathlib import Path

from flask import Flask, jsonify, request, send_from_directory

import db

SITE_DIR = Path(__file__).resolve().parent.parent
PHONE_RE = re.compile(r"^09\d{9}$")
POSTAL_RE = re.compile(r"^\d{10}$")
CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"

GENDERS = {"women", "men", "kids"}
SORTS = {"featured", "cheap", "expensive", "rating", "new", "off"}

app = Flask(__name__, static_folder=None)
app.json.ensure_ascii = False


# ---------------------------------------------------------------- helpers
def bad_request(message: str, status: int = 400):
    return jsonify({"ok": False, "error": message}), status


def new_order_code(conn: sqlite3.Connection) -> str:
    """یک کد پیگیری یکتا مثل CH-7K4P2M می‌سازد."""
    while True:
        code = "CH-" + "".join(secrets.choice(CODE_ALPHABET) for _ in range(6))
        exists = conn.execute("SELECT 1 FROM orders WHERE code = ?", (code,)).fetchone()
        if not exists:
            return code


def parse_qty(value) -> int:
    try:
        qty = int(value)
    except (TypeError, ValueError):
        return 0
    return qty if 1 <= qty <= 10 else 0


# ---------------------------------------------------------------- API
@app.get("/api/health")
def health():
    with db.connect() as conn:
        count = conn.execute("SELECT COUNT(*) AS n FROM products").fetchone()["n"]
    return jsonify({"ok": True, "products": count})


@app.get("/api/categories")
def categories():
    with db.connect() as conn:
        rows = conn.execute("SELECT * FROM categories").fetchall()
    return jsonify(
        {
            "ok": True,
            "categories": [
                {
                    "slug": row["slug"],
                    "name": row["name"],
                    "sub": row["sub"],
                    "tint": json.loads(row["tint"]),
                }
                for row in rows
            ],
        }
    )


@app.get("/api/products")
def products():
    gender = request.args.get("gender", "all")
    cat = request.args.get("cat", "")
    query = request.args.get("q", "").strip()
    only_offers = request.args.get("offers") == "1"
    sort = request.args.get("sort", "featured")

    clauses = []
    params: list = []

    if gender in GENDERS:
        clauses.append("gender = ?")
        params.append(gender)
    if cat:
        clauses.append("cat = ?")
        params.append(cat)
    if query:
        clauses.append("(name LIKE ? OR brand LIKE ?)")
        params.extend([f"%{query}%", f"%{query}%"])
    if only_offers:
        clauses.append("old_price > 0")

    where = f"WHERE {' AND '.join(clauses)}" if clauses else ""
    order = {
        "cheap": "price ASC",
        "expensive": "price DESC",
        "rating": "rating DESC, reviews DESC",
        "new": "reviews DESC",
        "off": "old_price DESC",
        "featured": "reviews DESC",
    }.get(sort, "reviews DESC")

    with db.connect() as conn:
        rows = conn.execute(f"SELECT * FROM products {where} ORDER BY {order}", params).fetchall()

    return jsonify({"ok": True, "products": [db.row_to_product(r) for r in rows]})


@app.get("/api/products/<product_id>")
def product(product_id: str):
    with db.connect() as conn:
        row = conn.execute("SELECT * FROM products WHERE id = ?", (product_id,)).fetchone()
    if not row:
        return bad_request("محصول پیدا نشد.", 404)
    return jsonify({"ok": True, "product": db.row_to_product(row)})


@app.get("/api/settings")
def settings():
    return jsonify({"ok": True, **db.shop_settings()})


@app.post("/api/orders")
def create_order():
    payload = request.get_json(silent=True) or {}
    customer = payload.get("customer") or {}
    items = payload.get("items") or []

    name = str(customer.get("name", "")).strip()
    phone = str(customer.get("phone", "")).strip()
    city = str(customer.get("city", "")).strip()
    address = str(customer.get("address", "")).strip()
    postal = str(customer.get("postal", "")).strip()
    note = str(payload.get("note", "")).strip()[:500]

    if len(name) < 3:
        return bad_request("نام و نام خانوادگی را کامل بنویس.")
    if not PHONE_RE.match(phone):
        return bad_request("شمارهٔ موبایل باید ۱۱ رقم و با ۰۹ شروع شود.")
    if len(city) < 2:
        return bad_request("نام شهر را بنویس.")
    if len(address) < 10:
        return bad_request("نشانی را کامل‌تر بنویس (حداقل ۱۰ کاراکتر).")
    if postal and not POSTAL_RE.match(postal):
        return bad_request("کد پستی باید ۱۰ رقم باشد.")
    if not isinstance(items, list) or not items:
        return bad_request("سبد خرید خالی است.")

    wanted: dict[str, int] = {}
    for item in items:
        product_id = str(item.get("id", "")).strip()
        qty = parse_qty(item.get("qty", 1))
        if not product_id or not qty:
            return bad_request("یکی از اقلام سبد خرید معتبر نیست.")
        wanted[product_id] = wanted.get(product_id, 0) + qty

    settings = db.shop_settings()

    with db.connect() as conn:
        placeholders = ",".join("?" for _ in wanted)
        rows = conn.execute(f"SELECT * FROM products WHERE id IN ({placeholders})", list(wanted)).fetchall()
        found = {row["id"]: row for row in rows}

        missing = [pid for pid in wanted if pid not in found]
        if missing:
            return bad_request("بعضی محصولات دیگر موجود نیستند؛ صفحه را تازه کن.", 409)

        lines = []
        subtotal = 0
        for pid, qty in wanted.items():
            row = found[pid]
            line_total = row["price"] * qty
            subtotal += line_total
            lines.append((pid, row["name"], row["price"], qty))

        shipping = 0 if subtotal >= settings["freeShipping"] else settings["shippingCost"]
        total = subtotal + shipping
        code = new_order_code(conn)

        cursor = conn.execute(
            """
            INSERT INTO orders (code, name, phone, city, address, postal, note,
                                subtotal, shipping, total)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (code, name, phone, city, address, postal, note, subtotal, shipping, total),
        )
        order_id = cursor.lastrowid
        conn.executemany(
            """
            INSERT INTO order_items (order_id, product_id, name, price, qty)
            VALUES (?, ?, ?, ?, ?)
            """,
            [(order_id, pid, title, price, qty) for pid, title, price, qty in lines],
        )

    return (
        jsonify(
            {
                "ok": True,
                "order": {
                    "code": code,
                    "subtotal": subtotal,
                    "shipping": shipping,
                    "total": total,
                    "items": [
                        {"id": pid, "name": title, "price": price, "qty": qty}
                        for pid, title, price, qty in lines
                    ],
                },
            }
        ),
        201,
    )


@app.get("/api/orders/<code>")
def order_detail(code: str):
    with db.connect() as conn:
        row = conn.execute("SELECT * FROM orders WHERE code = ?", (code.upper(),)).fetchone()
        if not row:
            return bad_request("سفارشی با این کد پیدا نشد.", 404)
        items = conn.execute(
            "SELECT product_id, name, price, qty FROM order_items WHERE order_id = ?",
            (row["id"],),
        ).fetchall()

    return jsonify(
        {
            "ok": True,
            "order": {
                "code": row["code"],
                "status": row["status"],
                "created_at": row["created_at"],
                "customer": {
                    "name": row["name"],
                    "phone": row["phone"],
                    "city": row["city"],
                    "address": row["address"],
                },
                "subtotal": row["subtotal"],
                "shipping": row["shipping"],
                "total": row["total"],
                "items": [dict(item) for item in items],
            },
        }
    )


# ---------------------------------------------------------------- static site
@app.get("/")
def index():
    return send_from_directory(SITE_DIR, "index.html")


@app.get("/<path:filename>")
def static_files(filename: str):
    target = SITE_DIR / filename
    if not target.is_file():
        return bad_request("فایل پیدا نشد.", 404)
    return send_from_directory(SITE_DIR, filename)


if __name__ == "__main__":
    db.init_db()
    app.run(
        host=os.environ.get("SHOP_HOST", "127.0.0.1"),
        port=int(os.environ.get("SHOP_PORT", "8000")),
        debug=os.environ.get("SHOP_DEBUG") == "1",
    )
