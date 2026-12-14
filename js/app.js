/* ==========================================
   LIBERTA CAFE - MENU APP
   ========================================== */
(function () {
  'use strict';

  let data = loadData();
  let activeCategory = 'all';
  let searchTerm = '';
  let heroIndex = 0;
  let heroTimer = null;

  const $ = (id) => document.getElementById(id);
  const q = (sel, ctx = document) => ctx.querySelector(sel);
  const qa = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  document.addEventListener('DOMContentLoaded', init);

  function init() {
    applyTheme();
    renderNavBrand();
    renderHero();
    renderVerse();
    renderPromoCarousel();
    renderCategories();
    renderProducts();
    renderOffers();
    renderAbout();
    bindUI();
    initReveal();
    initPopup();
    initLoader();
    initAutoSync();
  }

  /* ---------- Auto-sync with admin panel ---------- */
  function initAutoSync() {
    let lastJson = JSON.stringify(data);
    const sync = () => {
      let next;
      try { next = loadData(); } catch (e) { return; }
      const json = JSON.stringify(next);
      if (json === lastJson) return;
      lastJson = json;
      data = next;
      applyTheme();
      renderNavBrand();
      renderHero();
      renderVerse();
      renderPromoCarousel();
      renderCategories();
      renderProducts();
      renderOffers();
      renderAbout();
    };

    window.addEventListener('liberta:data-changed', sync);
    window.addEventListener('storage', (e) => { if (!e.key || e.key === STORAGE_KEY) sync(); });
    if (typeof BroadcastChannel !== 'undefined') {
      try {
        const channel = new BroadcastChannel('liberta_menu_sync');
        channel.onmessage = (e) => { if (e.data && e.data.type === 'data-changed') sync(); };
      } catch (e) { /* تجاهل */ }
    }
    // رجوع للتبويب بعد تعديل في لوحة التحكم
    document.addEventListener('visibilitychange', () => { if (!document.hidden) sync(); });
    window.addEventListener('focus', sync);
  }

  /* ---------- Loader ---------- */
  function initLoader() {
    // الدالة العامّة في index.html هي المسؤولة عن الإخفاء (ismos حتى لو فشل JS).
    if (typeof window.__hideLibertaLoader === 'function') {
      setTimeout(window.__hideLibertaLoader, 350);
    } else {
      const loader = $('siteLoader');
      if (loader) {
        loader.classList.add('hidden');
        setTimeout(() => { loader.style.display = 'none'; }, 700);
      }
    }
  }

  /* ---------- Theme ---------- */
  function hexToRgb(hex) {
    const h = (hex || '').replace('#','').trim();
    const full = h.length === 3 ? h.split('').map(x=>x+x).join('') : h;
    if (!/^[0-9a-fA-F]{6}$/.test(full)) return null;
    return { r: parseInt(full.slice(0,2),16), g: parseInt(full.slice(2,4),16), b: parseInt(full.slice(4,6),16) };
  }
  function mix(hex, target, amount) {
    const rgb = hexToRgb(hex); if (!rgb) return hex;
    const t = target === 'white' ? 255 : 0;
    const m = Math.max(0, Math.min(1, amount));
    const toHex = (n)=> Math.round(n).toString(16).padStart(2,'0');
    const r = rgb.r + (t - rgb.r) * m;
    const g = rgb.g + (t - rgb.g) * m;
    const b = rgb.b + (t - rgb.b) * m;
    return '#' + toHex(r) + toHex(g) + toHex(b);
  }
  function rgba(hex, a){
    const rgb = hexToRgb(hex); if(!rgb) return 'rgba(255,241,212,'+a+')';
    return `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${a})`;
  }
  function applyBrandTheme() {
    const t = (typeof normalizeTheme === 'function') ? normalizeTheme(data.theme) : (data.theme || {});
    data.theme = t;
    const root = document.documentElement;
    const accent = t.colors?.accent || '#fff1d4';
    const base = t.colors?.base || '#4e240f';
    root.style.setProperty('--gold', accent);
    root.style.setProperty('--gold-2', mix(accent,'white',0.18));
    root.style.setProperty('--gold-deep', mix(accent,'black',0.18));
    root.style.setProperty('--line', rgba(accent, 0.18));
    root.style.setProperty('--line-strong', rgba(accent, 0.45));
    // dark surfaces based on base
    root.style.setProperty('--bg', mix(base,'black',0.25));
    root.style.setProperty('--bg-soft', mix(base,'black',0.12));
    root.style.setProperty('--bg-card', mix(base,'black',0.05));
    root.style.setProperty('--bg-card-2', mix(base,'white',0.03));
    root.style.setProperty('--surface', mix(base,'white',0.06));
    // light mode overrides
    let light = document.getElementById('theme-dynamic-light');
    if(!light){ light = document.createElement('style'); light.id='theme-dynamic-light'; document.head.appendChild(light); }
    light.textContent = `
      body.theme-light{
        --bg: ${mix(accent,'white',0.72)};
        --bg-soft: ${mix(accent,'white',0.52)};
        --bg-card: ${mix(accent,'white',0.84)};
        --bg-card-2: ${mix(accent,'white',0.76)};
        --surface: ${mix(accent,'white',0.58)};
        --text: ${base};
        --text-muted: ${mix(base,'white',0.35)};
        --line: ${rgba(base,0.14)};
        --line-strong: ${rgba(base,0.32)};
      }
      body.theme-light .brand-name{ color: ${base}; text-shadow:none; }
      body.theme-light .nav-links .nav-link{ color: ${base} !important; }
    `;
    applyLogoStyle();
  }
  function applyLogoStyle(){
    const t = (typeof normalizeTheme === 'function') ? normalizeTheme(data.theme) : (data.theme || {});
    const logoCfg = t.logo || {};
    const nav = document.getElementById('navLogo');
    const hero = document.getElementById('heroLogo');
    const apply = (el, size, fallbackRadius) => {
      if(!el) return;
      el.style.width = size + 'px';
      el.style.height = size + 'px';
      el.style.objectFit = 'contain';
      el.style.padding = '0';
      el.style.background = 'transparent';
      el.style.border = 'none';
      el.style.boxShadow = 'none';
      el.style.borderRadius = fallbackRadius;
      if (logoCfg.frame) {
        el.style.background = rgba((t.colors&&t.colors.accent)||'#fff1d4', 0.08);
        el.style.border = '1px solid ' + rgba((t.colors&&t.colors.accent)||'#fff1d4', 0.28);
        el.style.padding = '6px';
        el.style.boxShadow = '0 8px 24px rgba(0,0,0,0.22)';
      }
      if (logoCfg.shape === 'circle') el.style.borderRadius = '50%';
      else if (logoCfg.shape === 'rounded') el.style.borderRadius = '18px';
      else if (logoCfg.shape === 'square') el.style.borderRadius = '8px';
      else el.style.borderRadius = '0px'; // plain
    };
    apply(nav, logoCfg.navSize || 72, '0px');
    apply(hero, logoCfg.heroSize || 180, '0px');
  }
  function applyTheme() {
    const dark = data.theme ? data.theme.dark !== false : true;
    document.body.classList.toggle('theme-dark', dark);
    document.body.classList.toggle('theme-light', !dark);
    applyBrandTheme();
    const icon = q('#themeToggle i');
    if (icon) icon.className = dark ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
    const meta = q('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', dark ? (data.theme?.colors?.base || '#4e240f') : (data.theme?.colors?.accent || '#fff1d4'));
  }

  function toggleTheme() {
    data.theme = data.theme || {};
    data.theme.dark = !(data.theme.dark !== false);
    saveData(data);
    applyTheme();
  }

  /* ---------- Brand / Nav ---------- */
  function renderNavBrand() {
    const name = data.cafe.name || 'كافيه ليبيرتا';
    const logo = data.cafe.logo || 'assets/logo.png';
    $('navLogo').src = logo;
    $('navLogo').alt = name;
  }

  /* ---------- Hero ---------- */
  function renderHero() {
    const slider = $('heroSlider');
    const dotsWrap = $('heroDots');
    const banners = (data.banners || []).filter(b => b.active !== false);
    const slides = banners.length ? banners : [{ image: data.cafe.heroImage, title: data.cafe.heroTitle, subtitle: data.cafe.heroSubtitle }];

    slider.innerHTML = slides.map((b, i) => `
      <div class="hero-slide ${i === 0 ? 'active' : ''}" style="background-image:url('${escapeAttr(b.image)}')" data-index="${i}"></div>
    `).join('');

    dotsWrap.innerHTML = slides.length > 1 ? slides.map((_, i) => `
      <button class="hero-dot ${i === 0 ? 'active' : ''}" data-index="${i}" aria-label="شريحة ${i + 1}"></button>
    `).join('') : '';

    $('heroTitle').textContent = data.cafe.name || 'كافيه ليبيرتا';
    $('heroSubtitle').textContent = data.cafe.heroSubtitle || data.cafe.tagline || '';
    $('heroLogo').src = data.cafe.logo || 'assets/logo.png';
    $('statProducts').textContent = (data.products || []).filter(p => p.available !== false).length;

    // dots click
    qa('.hero-dot', dotsWrap).forEach(btn => {
      btn.addEventListener('click', () => goHeroSlide(Number(btn.dataset.index)));
    });

    // auto rotate
    clearInterval(heroTimer);
    if (slides.length > 1) {
      heroTimer = setInterval(() => goHeroSlide(heroIndex + 1), 5500);
    }
  }

  function goHeroSlide(index) {
    const slides = qa('.hero-slide', $('heroSlider'));
    const dots = qa('.hero-dot', $('heroDots'));
    if (!slides.length) return;
    heroIndex = (index + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('active', i === heroIndex));
    dots.forEach((d, i) => d.classList.toggle('active', i === heroIndex));
  }

  /* ---------- Verse ---------- */
  let verseAudioBound = false;
  function renderVerse() {
    $('verseText').textContent = data.cafe.verse || '';
    $('verseRef').textContent = data.cafe.verseRef || '';

    const wrap = $('verseAudioWrap');
    const audio = $('verseAudio');
    const btn = $('verseAudioBtn');
    const icon = $('verseAudioIcon');
    const label = $('verseAudioLabel');
    const status = $('verseAudioStatus');
    const bar = $('verseAudioProgressBar');
    if (!wrap || !audio || !btn) return;

    const src = (data.cafe.verseAudio || '').trim();
    const labelText = data.cafe.verseAudioLabel || 'استماع للآية';
    if (label) label.textContent = labelText;
    if (!src) { wrap.style.display = 'none'; return; }
    wrap.style.display = '';

    if (audio.dataset.src !== src) {
      audio.pause();
      audio.src = src;
      audio.dataset.src = src;
      audio.load();
      if (bar) bar.style.width = '0%';
      wrap.classList.remove('playing','error');
      if (icon) icon.className = 'fa-solid fa-play';
      if (status) status.textContent = 'تلاوة بصوت القارئ مشاري العفاسي';
    }

    if (verseAudioBound) return;
    verseAudioBound = true;

    btn.addEventListener('click', async () => {
      try {
        if (audio.paused) { await audio.play(); } else { audio.pause(); }
      } catch (e) {
        wrap.classList.add('error');
        if (status) status.textContent = 'تعذر تشغيل الصوت. تأكد من اتصال الإنترنت أو غيّر رابط الصوت من لوحة التحكم.';
      }
    });

    audio.addEventListener('play', () => {
      wrap.classList.add('playing');
      wrap.classList.remove('error');
      if (icon) icon.className = 'fa-solid fa-pause';
      if (status) status.textContent = 'جاري تشغيل التلاوة...';
    });
    audio.addEventListener('pause', () => {
      wrap.classList.remove('playing');
      if (icon) icon.className = 'fa-solid fa-play';
      if (status && !audio.ended) status.textContent = 'تم الإيقاف مؤقتاً';
    });
    audio.addEventListener('ended', () => {
      wrap.classList.remove('playing');
      if (icon) icon.className = 'fa-solid fa-play';
      if (bar) bar.style.width = '0%';
      if (status) status.textContent = 'انتهت التلاوة. اضغط للإعادة';
    });
    audio.addEventListener('timeupdate', () => {
      if (!bar || !audio.duration) return;
      bar.style.width = ((audio.currentTime / audio.duration) * 100) + '%';
    });
    audio.addEventListener('error', () => {
      wrap.classList.add('error');
      wrap.classList.remove('playing');
      if (icon) icon.className = 'fa-solid fa-play';
      if (status) status.textContent = 'تعذر تحميل ملف الصوت. يمكنك تغيير الرابط من لوحة التحكم.';
    });
  }

  /* ---------- Promo Carousel ---------- */
  function renderPromoCarousel() {
    const banners = (data.banners || []).filter(b => b.active !== false);
    const indicators = $('promoIndicators');
    const slides = $('promoSlides');
    if (!banners.length) {
      $('banners').style.display = 'none';
      return;
    }
    $('banners').style.display = '';
    indicators.innerHTML = banners.map((_, i) => `
      <button type="button" data-bs-target="#promoCarousel" data-bs-slide-to="${i}" class="${i === 0 ? 'active' : ''}" aria-label="شريحة ${i + 1}"></button>
    `).join('');
    slides.innerHTML = banners.map((b, i) => `
      <div class="carousel-item ${i === 0 ? 'active' : ''}">
        <div class="promo-slide">
          <img class="promo-slide-bg" src="${escapeAttr(b.image)}" alt="${escapeAttr(b.title)}" loading="${i === 0 ? 'eager' : 'lazy'}">
          <div class="promo-slide-overlay"></div>
          <div class="promo-slide-content">
            ${b.tag ? `<span class="promo-tag"><i class="fa-solid fa-sparkles"></i> ${escapeHtml(b.tag)}</span>` : ''}
            <h3>${escapeHtml(b.title || '')}</h3>
            <p>${escapeHtml(b.subtitle || '')}</p>
          </div>
        </div>
      </div>
    `).join('');
  }

  /* ---------- Categories ---------- */
  function renderCategories() {
    const wrap = $('categoryTabs');
    const cats = (data.categories || []).slice().sort((a,b) => (a.order||0)-(b.order||0));
    const allBtn = `<button class="cat-tab ${activeCategory === 'all' ? 'active' : ''}" data-cat="all">
        <i class="fa-solid fa-border-all"></i><span>الكل</span>
      </button>`;
    wrap.innerHTML = allBtn + cats.map(c => `
      <button class="cat-tab ${activeCategory === c.id ? 'active' : ''}" data-cat="${escapeAttr(c.id)}">
        <i class="fa-solid ${escapeAttr(c.icon || 'fa-mug-hot')}"></i><span>${escapeHtml(c.name)}</span>
      </button>
    `).join('');

    qa('.cat-tab', wrap).forEach(btn => {
      btn.addEventListener('click', () => {
        activeCategory = btn.dataset.cat;
        qa('.cat-tab', wrap).forEach(b => b.classList.toggle('active', b === btn));
        renderProducts();
      });
    });
  }

  /* ---------- Products ---------- */
  function getFilteredProducts() {
    const term = searchTerm.trim().toLowerCase();
    return (data.products || []).filter(p => {
      if (p.available === false) return false;
      const matchCat = activeCategory === 'all' || p.category === activeCategory;
      const hay = ((p.name||'') + ' ' + (p.description||'') + ' ' + getCategoryName(data, p.category)).toLowerCase();
      const matchSearch = !term || hay.indexOf(term) !== -1;
      return matchCat && matchSearch;
    });
  }

  function renderProducts() {
    const grid = $('productsGrid');
    const items = getFilteredProducts();
    $('menuCount').textContent = items.length;

    if (!items.length) {
      grid.innerHTML = '';
      $('emptyState').classList.add('show');
      return;
    }
    $('emptyState').classList.remove('show');

    grid.innerHTML = items.map((p, i) => `
      <div class="col-12 col-sm-6 col-lg-4">
        <article class="product-card reveal" style="transition-delay:${Math.min(i, 8) * 0.05}s" data-id="${escapeAttr(p.id)}">
          <div class="product-media">
            <img class="product-img" src="${escapeAttr(p.image)}" alt="${escapeAttr(p.name)}" loading="lazy">
            ${p.badge ? `<span class="product-badge">${escapeHtml(p.badge)}</span>` : ''}
          </div>
          <div class="product-body">
            <span class="product-cat"><i class="fa-solid ${escapeAttr(catIcon(p.category))}"></i> ${escapeHtml(getCategoryName(data, p.category))}</span>
            <h3 class="product-name">${escapeHtml(p.name)}</h3>
            <p class="product-desc">${escapeHtml(p.description || '')}</p>
            <div class="product-footer">
              <div class="product-price">${Number(p.price) || 0} <small>${escapeHtml(data.cafe.currency || 'ر.س')}</small></div>
              <span class="product-action"><i class="fa-solid fa-arrow-left"></i></span>
            </div>
          </div>
        </article>
      </div>
    `).join('');

    // bind clicks
    qa('.product-card', grid).forEach(card => {
      card.addEventListener('click', () => openProduct(card.dataset.id));
      const img = card.querySelector('.product-img');
      if (img) {
        img.addEventListener('click', (e) => {
          e.stopPropagation();
          const p = (data.products || []).find(x => x.id === card.dataset.id);
          if (p) openLightbox(p.image, p.name);
        });
      }
    });

    // observe newly added reveal elements
    observeReveals(grid);
  }

  function catIcon(catId) {
    const c = (data.categories || []).find(x => x.id === catId);
    return c ? (c.icon || 'fa-mug-hot') : 'fa-mug-hot';
  }

  let currentModalProduct = null;

  function openProduct(id) {
    const p = (data.products || []).find(x => x.id === id);
    if (!p) return;
    currentModalProduct = p;
    $('pmImage').src = p.image || '';
    $('pmImage').alt = p.name || '';
    $('pmCategory').innerHTML = `<i class="fa-solid ${catIcon(p.category)}"></i> ${escapeHtml(getCategoryName(data, p.category))}`;
    $('pmTitle').textContent = p.name || '';
    $('pmDesc').textContent = p.description || '';
    $('pmPrice').innerHTML = `${Number(p.price) || 0} <small>${escapeHtml(data.cafe.currency || 'ر.س')}</small>`;
    const badge = $('pmBadge');
    if (p.badge) { badge.textContent = p.badge; badge.classList.add('show'); }
    else { badge.textContent = ''; badge.classList.remove('show'); }
    const modal = bootstrap.Modal.getOrCreateInstance($('productModal'));
    modal.show();
  }

  function openLightbox(src, caption) {
    if (!src) return;
    const lb = $('imageLightbox');
    $('lightboxImage').src = src;
    $('lightboxImage').alt = caption || '';
    $('lightboxCaption').textContent = caption || '';
    lb.classList.add('show');
    lb.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lightbox-open');
  }

  function closeLightbox() {
    const lb = $('imageLightbox');
    if (!lb) return;
    lb.classList.remove('show');
    lb.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lightbox-open');
    $('lightboxImage').src = '';
  }
  /* ---------- Offers ---------- */
  function renderOffers() {
    const grid = $('offersGrid');
    const offers = (data.offers || []).filter(o => o.active !== false);
    if (!offers.length) {
      $('offers').style.display = 'none';
      return;
    }
    $('offers').style.display = '';
    grid.innerHTML = offers.map((o, i) => {
      const save = (Number(o.oldPrice) || 0) - (Number(o.newPrice) || 0);
      return `
      <div class="col-md-6">
        <article class="offer-card reveal" style="transition-delay:${i * 0.1}s">
          <div class="offer-media">
            <img src="${escapeAttr(o.image)}" alt="${escapeAttr(o.title)}" loading="lazy">
            <span class="offer-ribbon"><i class="fa-solid fa-fire"></i> عرض حصري</span>
          </div>
          <div class="offer-body">
            <h3 class="offer-title">${escapeHtml(o.title || '')}</h3>
            <p class="offer-desc">${escapeHtml(o.desc || '')}</p>
            <div class="offer-prices">
              <span class="price-new">${Number(o.newPrice) || 0} ${escapeHtml(data.cafe.currency || 'ر.س')}</span>
              ${o.oldPrice ? `<span class="price-old">${Number(o.oldPrice)} ${escapeHtml(data.cafe.currency || 'ر.س')}</span>` : ''}
            </div>
            ${save > 0 ? `<span class="offer-save">وفّر ${save} ${escapeHtml(data.cafe.currency || 'ر.س')}</span>` : ''}
          </div>
        </article>
      </div>`;
    }).join('');
    observeReveals(grid);
  }

  /* ---------- About ---------- */
  function renderAbout() {
    const aboutImg = aboutImage;
    if (data.cafe.heroImage) aboutImg.src = data.cafe.heroImage;
  }
  /* ---------- UI bindings ---------- */
  function bindUI() {
    // theme
    $('themeToggle').addEventListener('click', toggleTheme);

    // product image lightbox
    const pmWrap = $('pmImageWrap');
    if (pmWrap) {
      pmWrap.addEventListener('click', () => {
        if (currentModalProduct && currentModalProduct.image) {
          openLightbox(currentModalProduct.image, currentModalProduct.name || '');
        }
      });
    }
    const lbClose = $('lightboxClose');
    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    const lb = $('imageLightbox');
    if (lb) {
      lb.addEventListener('click', (e) => {
        // close when clicking backdrop area
        if (e.target === lb) closeLightbox();
      });
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeLightbox();
    });

    // navbar scroll
    const nav = $('mainNav');
    const onScroll = () => {
      nav.classList.toggle('scrolled', window.scrollY > 30);
      $('backToTop').classList.toggle('show', window.scrollY > 600);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // back to top
    $('backToTop').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    // search
    const input = $('menuSearch');
    const clear = $('searchClear');
    input.addEventListener('input', (e) => {
      searchTerm = e.target.value;
      clear.classList.toggle('show', searchTerm.length > 0);
      renderProducts();
    });
    clear.addEventListener('click', () => {
      input.value = '';
      searchTerm = '';
      clear.classList.remove('show');
      renderProducts();
      input.focus();
    });

    // close mobile nav on link click
    qa('#navMenu .nav-link').forEach(link => {
      link.addEventListener('click', () => {
        const menu = $('navMenu');
        if (menu.classList.contains('show')) {
          bootstrap.Collapse.getOrCreateInstance(menu).hide();
        }
      });
    });

    // active nav link on scroll
    const sections = ['home','menu','offers','about'];
    const setActive = () => {
      let current = 'home';
      sections.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140 && rect.bottom >= 140) current = id;
        }
      });
      qa('.nav-links .nav-link').forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === '#' + current);
      });
    };
    window.addEventListener('scroll', setActive, { passive: true });
    setActive();
  }

  /* ---------- Reveal on scroll ---------- */
  let revealObserver = null;
  function initReveal() {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      qa('.reveal').forEach(el => el.classList.add('visible'));
      return;
    }
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    observeReveals(document);
  }

  function observeReveals(root) {
    const els = (root || document).querySelectorAll ? root.querySelectorAll('.reveal:not(.visible)') : [];
    els.forEach(el => {
      if (revealObserver) revealObserver.observe(el);
      else el.classList.add('visible');
    });
  }

  /* ---------- Promo popup ---------- */
  function initPopup() {
    const p = data.popup || {};

    // زر «تصفح المنيو»: يغلق النافذة وينقل الزائر لقسم المنيو بشكل موثوق.
    const popupBtn = $('popupCta');
    if (popupBtn) {
      popupBtn.addEventListener('click', () => {
        const modalEl = $('promoPopup');
        const inst = modalEl ? bootstrap.Modal.getInstance(modalEl) : null;
        if (inst) inst.hide();
        setTimeout(() => {
          document.querySelectorAll('.modal-backdrop').forEach(el => el.remove());
          document.body.classList.remove('modal-open');
          document.body.style.overflow = '';
          const menu = $('menu');
          if (menu) menu.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 260);
      });
    }

    if (!p.enabled) return;
    const seenKey = 'liberta_popup_seen';
    // show once per session
    if (sessionStorage.getItem(seenKey)) return;

    $('popupImage').src = p.image || data.cafe.heroImage || '';
    $('popupImage').alt = p.title || 'عرض';
    $('popupBadge').textContent = p.badge || 'حصري';
    $('popupTitle').textContent = p.title || '';
    $('popupText').textContent = p.text || '';
    const cta = $('popupCta');
    cta.innerHTML = `<span>${escapeHtml(p.buttonText || 'تصفح المنيو')}</span> <i class="fa-solid fa-arrow-left-long"></i>`;

    setTimeout(() => {
      // don't show if product modal is open
      if (document.querySelector('.modal.show')) return;
      const modal = bootstrap.Modal.getOrCreateInstance($('promoPopup'));
      modal.show();
      sessionStorage.setItem(seenKey, '1');
    }, 2200);
  }

  /* ---------- helpers ---------- */
  function escapeAttr(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

})();








