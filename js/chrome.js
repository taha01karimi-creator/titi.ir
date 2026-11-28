(function () {
  'use strict';

  // Header, drawers and footer shared by every page
  const page = document.body.dataset.page || 'home';
  const navClass = (name) => (page === name ? 'nav__link is-active' : 'nav__link');

  const icons = `
  <svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>
    <symbol id="i-glasses" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
      <path d="M4 16h12a3 3 0 0 1 3 3v2a6 6 0 0 1-6 6H9a5 5 0 0 1-5-5z"/><path d="M36 16H24a3 3 0 0 0-3 3v2a6 6 0 0 0 6 6h4a5 5 0 0 0 5-5z"/><path d="M19 19h2M4 16l2-5M36 16l-2-5"/>
    </symbol>
    <symbol id="i-cart" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 2-1.55L21 8H6"/><circle cx="9.5" cy="20" r="1.4"/><circle cx="17.5" cy="20" r="1.4"/></symbol>
    <symbol id="i-heart" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20.5S3.5 15.6 3.5 9.9A4.4 4.4 0 0 1 12 7a4.4 4.4 0 0 1 8.5 2.9c0 5.7-8.5 10.6-8.5 10.6z"/></symbol>
    <symbol id="i-search" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/></symbol>
    <symbol id="i-star" viewBox="0 0 24 24"><path d="M12 3.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.6 9.7l5.8-.8z"/></symbol>
    <symbol id="i-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></symbol>
    <symbol id="i-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 6-6 6 6 6"/></symbol>
    <symbol id="i-close" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></symbol>
    <symbol id="i-plus" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></symbol>
    <symbol id="i-minus" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12h14"/></symbol>
    <symbol id="i-trash" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/></symbol>
    <symbol id="i-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 13 4.5 4.5L19 7"/></symbol>
    <symbol id="i-truck" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M2 6h11v11H2zM13 9h4l4 4v4h-8z"/><circle cx="6" cy="19" r="1.8"/><circle cx="17.5" cy="19" r="1.8"/></symbol>
    <symbol id="i-shield" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v6c0 5-3.4 7.6-7 9-3.6-1.4-7-4-7-9V6z"/><path d="m9 12 2 2 4-4"/></symbol>
    <symbol id="i-refresh" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 5v6h-6"/></symbol>
    <symbol id="i-phone" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z"/></symbol>
    <symbol id="i-mail" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/></symbol>
    <symbol id="i-instagram" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r="1" fill="currentColor" stroke="none"/></symbol>
    <symbol id="i-telegram" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m21 4-3 16-6-4-3 3v-4l9-9-11 6-4-2z"/></symbol>
    <symbol id="i-whatsapp" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 11.7A8.5 8.5 0 0 1 7.9 19.4L3.5 20.5l1.1-4.3A8.5 8.5 0 1 1 20.5 11.7z"/><path d="M9 9c0 3 2 5 5 5.4l1-1.4 2 1c0 1.2-1 2-2.2 2-3.7 0-6.8-3-6.8-6.8C8 7.8 8.8 7 10 7l1 2z"/></symbol>
    <symbol id="i-top" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></symbol>
    <symbol id="i-home" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/></symbol>
    <symbol id="i-grid" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/></symbol>
    <symbol id="i-tag" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12.5V4h8.5L21 13.5 13.5 21z"/><circle cx="7.5" cy="8" r="1.4"/></symbol>
    <symbol id="i-gift" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9h18v4H3zM4.5 13v8h15v-8M12 9v12M12 9C9 9 7 7.6 7 5.8S8.4 3 9.6 3C11.6 3 12 6 12 9zM12 9c3 0 5-1.4 5-3.2S15.6 3 14.4 3C12.4 3 12 6 12 9z"/></symbol>
    <symbol id="i-clock" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></symbol>
    <symbol id="i-sliders" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2.4"/><circle cx="15" cy="17" r="2.4"/></symbol>
    <symbol id="i-sparkle" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6.3 6.3l2.8 2.8M14.9 14.9l2.8 2.8M17.7 6.3l-2.8 2.8M9.1 14.9l-2.8 2.8"/></symbol>
    <symbol id="i-send" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 3 10.5 13.5M21 3l-6.5 18-4-7.5L3 9.5z"/></symbol>
    <symbol id="i-ruler" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m3 16 13-13 5 5L8 21z"/><path d="m7 12 2 2M10 9l2 2M13 6l2 2"/></symbol>
    <symbol id="i-feather" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20 4c-6 0-11 4-11 10v6M4 20h9"/><path d="M20 4c0 6-4 10-10 10"/></symbol>
  </defs></svg>`;

  const announce = `
  <div class="announce">
    <div class="announce__track" id="announceTrack">
      <span><svg><use href="#i-truck"/></svg> ارسال رایگان برای خریدهای بالای ۵ میلیون تومان</span>
      <span><svg><use href="#i-shield"/></svg> ضمانت اصالت و ۱۸ ماه گارانتی فریم</span>
      <span><svg><use href="#i-gift"/></svg> با کد <b>CHESHM20</b> بیست درصد تخفیف اولین خرید</span>
      <span><svg><use href="#i-refresh"/></svg> هفت روز بازگشت بی‌قید و شرط</span>
    </div>
  </div>`;

  const header = `
  <header class="site-head" id="siteHead">
    <div class="shell head-inner">
      <a href="index.html" class="brand" aria-label="چشمک، خانه">
        <span class="brand__mark"><svg><use href="#i-glasses"/></svg></span>
        <span class="brand__text">
          <span class="brand__name">چشمک</span>
          <span class="brand__tag">EYEWEAR HOUSE</span>
        </span>
      </a>

      <nav class="nav" aria-label="ناوبری اصلی">
        <a href="index.html" class="${navClass('home')}">خانه</a>
        <div class="nav__item">
          <a href="shop.html" class="${navClass('shop')}">ویترین عینک <svg><use href="#i-chevron"/></svg></a>
          <div class="mega" id="megaMenu">
            <a href="shop.html" class="mega__all">هر ۱۱ سبک عینک در یک صفحه</a>
          </div>
        </div>
        <a href="shop.html?gender=women" class="nav__link">زنانه</a>
        <a href="shop.html?gender=men" class="nav__link">مردانه</a>
        <a href="shop.html?gender=kids" class="nav__link">بچگانه</a>
        <a href="shop.html?sort=off" class="nav__link hot">تخفیف‌ها</a>
        <a href="index.html#testimonials" class="nav__link">نظرات</a>
      </nav>

      <div class="head-actions">
        <button class="icon-btn" data-open-search aria-label="جست‌وجوی محصولات"><svg><use href="#i-search"/></svg></button>
        <button class="icon-btn" data-open-wish aria-label="علاقه‌مندی‌ها">
          <svg><use href="#i-heart"/></svg><span class="count-pill" id="wishCount">۰</span>
        </button>
        <button class="icon-btn" data-open-cart aria-label="سبد خرید">
          <svg><use href="#i-cart"/></svg><span class="count-pill" id="cartCount">۰</span>
        </button>
        <button class="icon-btn hamburger" data-open-menu aria-label="منو" aria-expanded="false">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
  </header>`;

  const cartDrawer = `
  <aside class="drawer" id="cartDrawer" aria-hidden="true" aria-label="سبد خرید">
    <div class="drawer__head">
      <div class="drawer__title"><svg><use href="#i-cart"/></svg> سبد خرید <small id="cartDrawerCount">۰ کالا</small></div>
      <button class="icon-btn" data-close-all aria-label="بستن"><svg><use href="#i-close"/></svg></button>
    </div>
    <div class="drawer__body">
      <div class="ship" id="shipBox">
        <span class="ship__pct" id="shipPct">۰٪</span>
        <div class="ship__head">
          <svg><use href="#i-truck"/></svg>
          <span id="shipText">خرید بالای <b>۵٬۰۰۰٬۰۰۰ تومان</b> ارسال رایگان دارد</span>
        </div>
        <div class="ship__track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" id="shipBar">
          <div class="ship__fill" id="shipFill"></div>
        </div>
        <div class="ship__marks" id="shipMarks">
          <span>۰</span><span>۱٬۲۵۰٬۰۰۰</span><span>۲٬۵۰۰٬۰۰۰</span><span>۳٬۷۵۰٬۰۰۰</span><span>۵٬۰۰۰٬۰۰۰</span>
        </div>
      </div>
      <div id="cartItems"></div>
      <div class="empty-state" id="cartEmpty">
        <svg><use href="#i-cart"/></svg>
        <strong>سبد خرید خالی است</strong>
        <p>از ویترین یک قاب انتخاب کن؛ ارسال بالای ۵ میلیون تومان رایگان می‌شود.</p>
        <a href="shop.html" class="btn btn--ghost btn--sm" data-close-all>انتخاب عینک</a>
      </div>
    </div>
    <div class="drawer__foot">
      <div class="sum-row"><span>جمع کالاها</span><b id="cartSubtotal">۰ تومان</b></div>
      <div class="sum-row"><span>سود شما از تخفیف</span><b id="cartDiscount" class="free">۰ تومان</b></div>
      <div class="sum-row"><span>هزینه ارسال</span><b id="cartShip">—</b></div>
      <div class="sum-row sum-row--total"><span>مبلغ قابل پرداخت</span><b id="cartTotal">۰ تومان</b></div>
      <button class="btn btn--primary btn--block" id="checkoutBtn">ادامه فرآیند خرید <svg><use href="#i-arrow"/></svg></button>
    </div>
  </aside>`;

  const wishDrawer = `
  <aside class="drawer" id="wishDrawer" aria-hidden="true" aria-label="علاقه‌مندی‌ها">
    <div class="drawer__head">
      <div class="drawer__title"><svg><use href="#i-heart"/></svg> علاقه‌مندی‌ها <small id="wishDrawerCount">۰</small></div>
      <button class="icon-btn" data-close-all aria-label="بستن"><svg><use href="#i-close"/></svg></button>
    </div>
    <div class="drawer__body">
      <div id="wishItems"></div>
      <div class="empty-state" id="wishEmpty">
        <svg><use href="#i-heart"/></svg>
        <strong>لیست خالی است</strong>
        <p>محصولات موردعلاقه‌ات را با آیکون قلب ذخیره کن تا بعداً راحت پیدایشان کنی.</p>
        <a href="shop.html" class="btn btn--ghost btn--sm" data-close-all>مشاهده محصولات</a>
      </div>
    </div>
    <div class="drawer__foot">
      <button class="btn btn--primary btn--block" id="wishAddAll">افزودن همه به سبد خرید</button>
      <a href="shop.html?wish=1" class="btn btn--ghost btn--block" data-close-all>فقط علاقه‌مندی‌ها</a>
    </div>
  </aside>`;

  const mobileMenu = `
  <div class="mobile-menu" id="mobileMenu" aria-hidden="true">
    <div class="mobile-menu__head">
      <a href="index.html" class="brand">
        <span class="brand__mark"><svg><use href="#i-glasses"/></svg></span>
        <span class="brand__text"><span class="brand__name">چشمک</span><span class="brand__tag">EYEWEAR HOUSE</span></span>
      </a>
      <button class="icon-btn" data-close-all aria-label="بستن"><svg><use href="#i-close"/></svg></button>
    </div>
    <div class="mobile-menu__nav">
      <a href="shop.html">همه محصولات <svg><use href="#i-chevron"/></svg></a>
      <a href="shop.html?gender=women">زنانه <svg><use href="#i-chevron"/></svg></a>
      <a href="shop.html?gender=men">مردانه <svg><use href="#i-chevron"/></svg></a>
      <a href="shop.html?gender=kids">بچگانه <svg><use href="#i-chevron"/></svg></a>
      <a href="shop.html?sort=off">تخفیف‌های فعال <svg><use href="#i-chevron"/></svg></a>
      <a href="index.html#testimonials">نظرات مشتریان <svg><use href="#i-chevron"/></svg></a>
    </div>
    <span class="mobile-menu__label">۱۱ سبک عینک</span>
    <div class="mobile-cats" id="mobileCats"></div>
  </div>`;

  const search = `
  <div class="search-overlay" id="searchOverlay" aria-hidden="true">
    <div class="search-box">
      <div class="search-box__field">
        <svg><use href="#i-search"/></svg>
        <input type="search" id="globalSearch" placeholder="نام محصول، سبک یا برند…" aria-label="جست‌وجو">
        <button class="icon-btn" data-close-all aria-label="بستن"><svg><use href="#i-close"/></svg></button>
      </div>
      <div class="search-suggest" id="searchSuggest">
        <button class="chip" data-term="هوانوردی">هوانوردی</button>
        <button class="chip" data-term="کت‌آی">کت‌آی</button>
        <button class="chip" data-term="بچگانه">بچگانه</button>
        <button class="chip" data-term="آینه‌ای">آینه‌ای</button>
        <button class="chip" data-term="اورسایز">اورسایز</button>
      </div>
      <div class="search-results" id="searchResults"></div>
      <a href="shop.html" id="searchAll" class="btn btn--ghost btn--block">دیدن همه نتایج در فروشگاه <svg><use href="#i-arrow"/></svg></a>
    </div>
  </div>`;

  const bottomNav = `
  <nav class="mob-nav" aria-label="ناوبری موبایل">
    <a href="index.html" class="mob-nav__item"><svg><use href="#i-home"/></svg> خانه</a>
    <a href="shop.html" class="mob-nav__item"><svg><use href="#i-grid"/></svg> فروشگاه</a>
    <button class="mob-nav__item" data-open-search><svg><use href="#i-search"/></svg> جست‌وجو</button>
    <button class="mob-nav__item" data-open-wish><svg><use href="#i-heart"/></svg> علاقه
      <span class="count-pill" id="wishCountMob">۰</span>
    </button>
    <button class="mob-nav__item" data-open-cart><svg><use href="#i-cart"/></svg> سبد
      <span class="count-pill" id="cartCountMob">۰</span>
    </button>
  </nav>`;

  const footer = `
  <footer class="site-foot">
    <div class="shell">
      <div class="foot-grid">
        <div class="foot-brand">
          <a href="index.html" class="brand">
            <span class="brand__mark"><svg><use href="#i-glasses"/></svg></span>
            <span class="brand__text"><span class="brand__name">چشمک</span><span class="brand__tag">EYEWEAR HOUSE</span></span>
          </a>
          <p>خانه‌ی عینک‌های خاص. از سال ۱۳۹۳ قاب‌های اورجینال را با مشاوره تخصصی و ضمانت واقعی به دست شما می‌رسانیم.</p>
          <div class="socials">
            <a href="https://instagram.com/codelaine_dev" target="_blank" rel="noopener noreferrer" aria-label="اینستاگرام کدلاین"><svg><use href="#i-instagram"/></svg></a>
            <a href="https://t.me/TiTi_02460_bot" target="_blank" rel="noopener noreferrer" aria-label="ربات تلگرام کدلاین"><svg><use href="#i-telegram"/></svg></a>
          </div>
        </div>
        <div class="foot-col">
          <h4>فروشگاه</h4>
          <ul>
            <li><a href="shop.html">همه محصولات</a></li>
            <li><a href="shop.html?sort=off">تخفیف‌های فعال</a></li>
            <li><a href="shop.html?gender=women">زنانه</a></li>
            <li><a href="shop.html?gender=men">مردانه</a></li>
            <li><a href="shop.html?gender=kids">بچگانه</a></li>
            <li><a href="shop.html?wish=1">علاقه‌مندی‌ها</a></li>
          </ul>
        </div>
        <div class="foot-col">
          <h4>راهنما</h4>
          <ul>
            <li><a href="shop.html">راهنمای انتخاب فریم</a></li>
            <li><a href="shop.html">نحوه ارسال و تحویل</a></li>
            <li><a href="shop.html?sort=off">شرایط تخفیف</a></li>
            <li><a href="index.html#testimonials">نظرات مشتریان</a></li>
            <li><a href="index.html#faq">سوالات متداول</a></li>
          </ul>
        </div>
        <div class="foot-col foot-col--contact">
          <h4>تماس با ما</h4>
          <ul class="foot-contact">
            <li><svg><use href="#i-instagram"/></svg> <a href="https://instagram.com/codelaine_dev" target="_blank" rel="noopener noreferrer" style="color:inherit;text-decoration:none">اینستاگرام @codelaine_dev</a></li>
            <li><svg><use href="#i-telegram"/></svg> <a href="https://t.me/TiTi_02460_bot" target="_blank" rel="noopener noreferrer" style="color:inherit;text-decoration:none">ربات تلگرام @TiTi_02460_bot</a></li>
            <li><svg><use href="#i-clock"/></svg> شنبه تا پنجشنبه، ۹ تا ۲۱</li>
          </ul>
        </div>
      </div>
      <div class="foot-bottom">
        <span>© ۱۴۰۵ چشمک — تمام حقوق محفوظ است. · نمونه‌کار طراحی و توسعه: کدلاین</span>
        <div class="pay-badges">
          <span class="pay-badge">پرداخت امن</span>
          <span class="pay-badge">درگاه بانکی</span>
          <span class="pay-badge">خرید اقساطی</span>
        </div>
      </div>
    </div>
  </footer>`;

  const overlay = `
  <div class="overlay" id="overlay"></div>
  <div class="toasts" id="toasts" aria-live="polite" aria-atomic="false"></div>
  <button class="to-top" id="toTop" aria-label="بازگشت به بالا"><svg><use href="#i-top"/></svg></button>`;

  const topSlot = document.querySelector('[data-chrome="top"]');
  if (topSlot) topSlot.innerHTML = icons + announce + header;

  const bottomSlot = document.querySelector('[data-chrome="bottom"]');
  if (bottomSlot) bottomSlot.innerHTML = cartDrawer + wishDrawer + mobileMenu + search + overlay + bottomNav + footer;

  const mega = document.getElementById('megaMenu');
  if (mega) {
    const all = mega.querySelector('.mega__all');
    CATEGORIES.forEach((c) => {
      const a = document.createElement('a');
      a.href = `shop.html?cat=${c.slug}`;
      a.className = 'mega__link';
      a.innerHTML = `<i></i>${c.name}`;
      mega.insertBefore(a, all);
    });
  }

  const mobileCats = document.getElementById('mobileCats');
  if (mobileCats) {
    mobileCats.innerHTML = CATEGORIES.map(
      (c) => `<a href="shop.html?cat=${c.slug}"><i></i>${c.name}</a>`
    ).join('');
  }

  const pageToHref = { home: 'index.html', shop: 'shop.html' };
  document.querySelectorAll('.mob-nav__item').forEach((a) => {
    if (a.getAttribute('href') === pageToHref[page]) a.classList.add('is-active');
  });
})();
