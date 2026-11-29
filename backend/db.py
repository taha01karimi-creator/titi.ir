"""لایهٔ دیتابیس فروشگاه چشمک.

دادهٔ محصولات از فایل ``data/catalog.json`` خوانده می‌شود و فقط بار اول
داخل SQLite ریخته می‌شود. سفارش‌ها هم در همین فایل می‌مانند.
"""

from __future__ import annotations

import json
import os
import sqlite3
from contextlib import contextmanager
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
CATALOG_FILE = BASE_DIR / "data" / "catalog.json"
DEFAULT_DB = BASE_DIR / "data" / "shop.db"

SCHEMA = """
CREATE TABLE IF NOT EXISTS categories (
    slug TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    sub  TEXT NOT NULL,
    tint TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS products (
    id        TEXT PRIMARY KEY,
    name      TEXT NOT NULL,
    cat       TEXT NOT NULL,
    gender    TEXT NOT NULL,
    brand     TEXT NOT NULL,
    price     INTEGER NOT NULL,
    old_price INTEGER NOT NULL DEFAULT 0,
    rating    REAL NOT NULL DEFAULT 0,
    reviews   INTEGER NOT NULL DEFAULT 0,
    badge     TEXT NOT NULL DEFAULT '',
    colors    TEXT NOT NULL DEFAULT '[]'
);

CREATE TABLE IF NOT EXISTS orders (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    code       TEXT NOT NULL UNIQUE,
    name       TEXT NOT NULL,
    phone      TEXT NOT NULL,
    city       TEXT NOT NULL,
    address    TEXT NOT NULL,
    postal     TEXT NOT NULL DEFAULT '',
    note       TEXT NOT NULL DEFAULT '',
    subtotal   INTEGER NOT NULL,
    shipping   INTEGER NOT NULL,
    total      INTEGER NOT NULL,
    status     TEXT NOT NULL DEFAULT 'new',
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS order_items (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id   INTEGER NOT NULL REFERENCES orders (id) ON DELETE CASCADE,
    product_id TEXT NOT NULL,
    name       TEXT NOT NULL,
    price      INTEGER NOT NULL,
    qty        INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_orders_code ON orders (code);
"""


def db_path() -> str:
    """مسیر فایل دیتابیس؛ با متغیر محیطی ``SHOP_DB_PATH`` قابل تغییر است."""
    return os.environ.get("SHOP_DB_PATH") or str(DEFAULT_DB)


@contextmanager
def connect():
    path = db_path()
    Path(path).parent.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(path)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON")
    try:
        yield conn
        conn.commit()
    finally:
        conn.close()


def init_db() -> None:
    """ساخت جدول‌ها و بارگذاری اولیهٔ محصولات از فایل کاتالوگ."""
    with connect() as conn:
        conn.executescript(SCHEMA)
        filled = conn.execute("SELECT COUNT(*) AS n FROM products").fetchone()["n"]
        if filled:
            return

        catalog = json.loads(CATALOG_FILE.read_text(encoding="utf-8"))

        conn.executemany(
            "INSERT INTO categories (slug, name, sub, tint) VALUES (?, ?, ?, ?)",
            [(c["slug"], c["name"], c["sub"], json.dumps(c["tint"])) for c in catalog["categories"]],
        )
        conn.executemany(
            """
            INSERT INTO products (
                id, name, cat, gender, brand, price, old_price,
                rating, reviews, badge, colors
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            [
                (
                    p["id"],
                    p["name"],
                    p["cat"],
                    p["gender"],
                    p["brand"],
                    int(p["price"]),
                    int(p.get("oldPrice") or 0),
                    float(p.get("rating") or 0),
                    int(p.get("reviews") or 0),
                    p.get("badge") or "",
                    json.dumps(p.get("colors") or []),
                )
                for p in catalog["products"]
            ],
        )


def shop_settings() -> dict:
    """مقادیری که فرانت‌اند برای سبد خرید لازم دارد."""
    catalog = json.loads(CATALOG_FILE.read_text(encoding="utf-8"))
    return {
        "freeShipping": int(catalog["shop"]["freeShipping"]),
        "shippingCost": 89000,
    }


def row_to_product(row: sqlite3.Row) -> dict:
    """تبدیل رکورد دیتابیس به شکلی که جاوااسکریپت انتظار دارد."""
    return {
        "id": row["id"],
        "name": row["name"],
        "cat": row["cat"],
        "gender": row["gender"],
        "brand": row["brand"],
        "price": row["price"],
        "oldPrice": row["old_price"],
        "rating": row["rating"],
        "reviews": row["reviews"],
        "badge": row["badge"],
        "colors": json.loads(row["colors"] or "[]"),
    }
