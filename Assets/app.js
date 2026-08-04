/* ============================================================
   Natural Herbal Clinic — app.js
   Single-file vanilla JS application.
   Modules:
     ComponentLoader  – header / footer injection
     CartManager      – localStorage cart state
     ProductRenderer  – shared product card builder
     HomePage         – featured & new product sections
     ShopPage         – filter, sort, render
     ProductDetailPage– product-detail.html logic
     CartPage         – cart.html logic
     Animations       – IntersectionObserver fade-ups
     Header           – scroll shadow, mobile menu, active nav
     Toast            – notification system
     Footer           – copyright year, newsletter
   ============================================================ */

'use strict';

/* ─── CONSTANTS ─────────────────────────────────────────── */

const CART_KEY        = 'tales_cart';
const FREE_SHIP_THRESHOLD = 49;
const VALID_PROMO     = { 'TALES10': 0.10, 'WELLNESS20': 0.20 };

/* ─── UTILITY HELPERS ────────────────────────────────────── */

const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

const formatPrice = (n) => `TSh ${Number(n).toLocaleString()}`;

const currentPage = () => {
  // Hosts can serve shop.html as /shop, so match both file and pretty URLs.
  const raw = window.location.pathname.replace(/\\/g, '/');
  const segment = raw.split('/').filter(Boolean).pop() || '';
  const pageName = segment.toLowerCase().replace(/\.html?$/, '');

  if (!pageName || pageName === 'index')      return 'index';
  if (pageName === 'shop')                    return 'shop';
  if (pageName === 'product-detail')          return 'product';
  if (pageName === 'cart')                    return 'cart';
  return 'index';
};

const getParam = (name) => new URLSearchParams(window.location.search).get(name);

const getProducts = () => {
  if (typeof products !== 'undefined' && Array.isArray(products)) return products;
  if (typeof window !== 'undefined' && Array.isArray(window.products)) return window.products;
  console.error('Product data failed to load. Check that Assets/data/product.js exists with this exact casing on the deployed host.');
  return [];
};

const Icon = (() => {
  const paths = {
    check: '<path d="M20 6 9 17l-5-5"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    plus: '<path d="M12 5v14"/><path d="M5 12h14"/>',
    cart: '<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>',
    heart: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78Z"/>',
    heartFilled: '<path class="icon--filled" d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78Z"/>',
    truck: '<path d="M14 18V6H3v12h2"/><path d="M15 18h2"/><path d="M19 18h2v-5l-3-4h-4"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
  };

  function svg(name, className = 'icon') {
    return `<svg class="${className}" viewBox="0 0 24 24" aria-hidden="true">${paths[name] || paths.info}</svg>`;
  }

  return { svg };
})();

/* ─── COMPONENT LOADER ────────────────────────────────────── */

const ComponentLoader = (() => {

  async function load(url) {
    try {
      const r = await fetch(url);
      if (!r.ok) throw new Error(`Failed to load ${url}`);
      return await r.text();
    } catch (e) {
      console.warn(e);
      return '';
    }
  }

  // Strip any <script> blocks injected by dev tools (e.g. Live Server WebSocket
  // reload script) before setting innerHTML. Live Server injects its script into
  // HTML fragment files at the nearest closing tag it finds, which lands inside
  // SVG elements in footer.html and corrupts the DOM structure — causing
  // everything after the social icons (Quick Links, Customer Care, Newsletter,
  // footer bottom) to silently drop out of the render tree.
  function stripScripts(html) {
    return html.replace(/<script[\s\S]*?<\/script>/gi, '');
  }

  async function inject() {
    const [headerHTML, footerHTML] = await Promise.all([
      load('components/header.html'),
      load('components/footer.html'),
    ]);

    const headerMount = $('#header-mount');
    const footerMount = $('#footer-mount');

    if (headerMount) headerMount.innerHTML = stripScripts(headerHTML);
    if (footerMount) footerMount.innerHTML = stripScripts(footerHTML);
  }

  return { inject };
})();

/* ─── TOAST SYSTEM ────────────────────────────────────────── */

const Toast = (() => {
  const getContainer = () => $('#toast-container');

  function show(message, type = 'success', duration = 3000) {
    const container = getContainer();
    if (!container) return;

    const icons = {
      success: Icon.svg('check', 'icon toast__status-icon'),
      error: Icon.svg('x', 'icon toast__status-icon'),
      info: Icon.svg('info', 'icon toast__status-icon'),
    };

    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;
    toast.setAttribute('role', 'alert');
    toast.innerHTML = `
      <span class="toast__icon" aria-hidden="true">${icons[type] || icons.info}</span>
      <span class="toast__msg">${message}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('removing');
      toast.addEventListener('animationend', () => toast.remove(), { once: true });
    }, duration);
  }

  return { show };
})();

/* ─── CART MANAGER ────────────────────────────────────────── */

const CartManager = (() => {

  function read() {
    try {
      return JSON.parse(localStorage.getItem(CART_KEY) || '[]');
    } catch {
      return [];
    }
  }

  function write(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateCountBadge();
    window.dispatchEvent(new CustomEvent('cartUpdated'));
  }

  function getCart() { return read(); }

  function addItem(productId, quantity = 1) {
    const product = getProducts().find(p => p.id === productId);
    if (!product) return;

    const cart = read();
    const existing = cart.find(i => i.id === productId);

    if (existing) {
      existing.quantity = Math.min(existing.quantity + quantity, 99);
    } else {
      cart.push({
        id:       product.id,
        name:     product.name,
        price:    product.price,
        image:    product.image,
        category: product.category,
        quantity,
      });
    }

    write(cart);
    Toast.show(`<strong>${product.name}</strong> added to cart`, 'success');
  }

  function removeItem(productId) {
    const cart = read().filter(i => i.id !== productId);
    write(cart);
    Toast.show('Item removed from cart', 'info');
  }

  function updateQuantity(productId, quantity) {
    const cart = read();
    const item = cart.find(i => i.id === productId);
    if (item) {
      if (quantity < 1) { removeItem(productId); return; }
      item.quantity = Math.min(quantity, 99);
      write(cart);
    }
  }

  function clear() {
    write([]);
    Toast.show('Cart cleared', 'info');
  }

  function getTotal() {
    return read().reduce((sum, i) => sum + i.price * i.quantity, 0);
  }

  function getItemCount() {
    return read().reduce((sum, i) => sum + i.quantity, 0);
  }

  function updateCountBadge() {
    const badge = $('#cart-count');
    if (badge) {
      const count = getItemCount();
      badge.textContent = count;
      badge.style.display = count > 0 ? 'flex' : 'none';
    }
  }

  return { getCart, addItem, removeItem, updateQuantity, clear, getTotal, getItemCount, updateCountBadge };
})();

/* ─── PRODUCT RENDERER ────────────────────────────────────── */

const ProductRenderer = (() => {

  function createCard(product) {
    const badgeClass = product.badge === 'Bestseller'
      ? 'product-card__badge'
      : product.badge === 'New'
        ? 'product-card__badge product-card__badge--new'
        : '';

    const badgeHTML = product.badge
      ? `<span class="${badgeClass}" aria-label="${product.badge}">${product.badge}</span>`
      : '';

    const card = document.createElement('article');
    card.className = 'product-card fade-up';
    card.setAttribute('aria-label', product.name);
    card.innerHTML = `
      <a href="product-detail.html?id=${product.id}" class="product-card__image-wrapper" aria-label="View ${product.name}" tabindex="-1">
        ${badgeHTML}
        <img
          class="product-card__image"
          src="${product.image}"
          alt="${product.name}"
          loading="lazy"
          decoding="async"
        />
        <button
          class="product-card__wishlist"
          aria-label="Save ${product.name} to wishlist"
          aria-pressed="false"
          data-id="${product.id}"
        >${Icon.svg('heart', 'icon product-card__wishlist-icon')}</button>
      </a>
      <div class="product-card__body">
        <p class="product-card__category">${product.category}</p>
        <h3 class="product-card__name">
          <a href="product-detail.html?id=${product.id}">${product.name}</a>
        </h3>
        <p class="product-card__desc">${product.shortDescription}</p>
        <div class="product-card__footer">
          <span class="product-card__price" aria-label="Price: ${formatPrice(product.price)}">${formatPrice(product.price)}</span>
          <button
            class="product-card__add-btn"
            data-id="${product.id}"
            aria-label="Add ${product.name} to cart"
          >
            ${Icon.svg('plus', 'icon product-card__btn-icon')}
            Add to Cart
          </button>
        </div>
      </div>
    `;

    // Add to cart
    card.querySelector('.product-card__add-btn').addEventListener('click', (e) => {
      e.preventDefault();
      CartManager.addItem(product.id);
      const btn = e.currentTarget;
      btn.innerHTML = `${Icon.svg('check', 'icon product-card__btn-icon')} Added`;
      btn.style.background = '#15803d';
      setTimeout(() => {
        btn.innerHTML = `${Icon.svg('plus', 'icon product-card__btn-icon')} Add to Cart`;
        btn.style.background = '';
      }, 1800);
    });

    // Wishlist toggle
    card.querySelector('.product-card__wishlist').addEventListener('click', (e) => {
      e.preventDefault();
      const btn = e.currentTarget;
      const isActive = btn.classList.toggle('is-active');
      btn.setAttribute('aria-pressed', String(isActive));
      btn.innerHTML = Icon.svg(isActive ? 'heartFilled' : 'heart', 'icon product-card__wishlist-icon');
    });

    return card;
  }

  function renderGrid(containerEl, productList) {
    containerEl.innerHTML = '';
    if (productList.length === 0) return;
    productList.forEach(p => containerEl.appendChild(createCard(p)));
    // trigger fade-up observer for newly added items
    AnimationManager.observeAll();
  }

  return { createCard, renderGrid };
})();

/* ─── ANIMATION MANAGER ───────────────────────────────────── */

const AnimationManager = (() => {

  let observer;

  function init() {
    // Use lower threshold on mobile for better fade-up visibility
    const isMobile = window.innerWidth <= 768;
    const threshold = isMobile ? 0.01 : 0.12;  // 1% on mobile, 12% on desktop

    observer = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          observer.unobserve(e.target);
        }
      });
    }, { threshold });

    observeAll();
    
    // Force visible class for elements already in viewport on initial load
    setTimeout(() => {
      $$('.fade-up:not(.visible)').forEach(el => {
        const rect = el.getBoundingClientRect();
        // If element is in viewport (within 100px below fold for mobile buffer)
        if (rect.top <= window.innerHeight + 100 && rect.bottom >= -100) {
          el.classList.add('visible');
          observer.unobserve(el);
        }
      });
    }, 100);
  }

  function observeAll() {
    if (!observer) return;
    $$('.fade-up:not(.visible)').forEach(el => {
      observer.observe(el);
      // Immediate viewport check for newly added elements (fixes mobile rendering)
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 100 && rect.bottom >= -100) {
        el.classList.add('visible');
        observer.unobserve(el);
      }
    });
  }

  return { init, observeAll };
})();

/* ─── TRUST BAR ANIMATION (Mobile-Only Marquee) ─────────────────────────── */

const TrustBarAnimation = (() => {

  function init() {
    // Only run on mobile devices (max-width: 480px)
    const isMobile = () => window.innerWidth <= 480;

    if (!isMobile()) return;

    const marquee = $('.trust-bar__marquee');
    const items = $$('.trust-bar__grid .trust-item');

    if (!marquee || items.length === 0) return;

    // Ensure the animation is properly initialized
    // Note: The CSS handles the animation via @media query
    // This JS module provides a hook for future enhancements (e.g., pause on hover)

    // Pause animation on user interaction for accessibility
    marquee.addEventListener('mouseenter', () => {
      items.forEach(item => {
        item.style.animationPlayState = 'paused';
      });
    });

    marquee.addEventListener('mouseleave', () => {
      items.forEach(item => {
        item.style.animationPlayState = 'running';
      });
    });

    // Handle window resize: reinitialize if viewport crosses mobile threshold
    let resizeTimeout;
    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        const isNowMobile = window.innerWidth <= 480;
        items.forEach(item => {
          item.style.animationPlayState = isNowMobile ? 'running' : 'paused';
        });
      }, 250);
    };

    window.addEventListener('resize', handleResize, { passive: true });
  }

  return { init };
})();

/* ─── HEADER CONTROLLER ───────────────────────────────────── */

const HeaderController = (() => {

  function init() {
    // Sticky scroll shadow
    const header = $('#main-header');
    if (header) {
      const onScroll = () => {
        header.classList.toggle('scrolled', window.scrollY > 8);
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    // Mobile menu toggle
    const toggle = $('#mobile-menu-toggle');
    const mobileNav = $('#mobile-nav');
    if (toggle && mobileNav) {
      toggle.addEventListener('click', () => {
        const isOpen = mobileNav.classList.toggle('open');
        toggle.setAttribute('aria-expanded', isOpen);
        // Animate hamburger to X
        const spans = $$('span', toggle);
        if (isOpen) {
          spans[0].style.transform = 'translateY(7px) rotate(45deg)';
          spans[1].style.opacity   = '0';
          spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
        } else {
          spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
        }
      });
    }

    // Active nav link — exact filename + optional category param awareness
    const page    = currentPage();
    const catParam = getParam('cat');   // e.g. "Tea", "Bundles", "Capsules"

    $$('.nav__link[data-page]').forEach(link => {
      const pg = link.dataset.page;

      // Direct page match
      if (pg === page) {
        // On shop page: only highlight the specific sub-nav that matches the
        // active category filter; if no category, highlight the plain "shop" link
        if (pg === 'shop') {
          if (!catParam) { link.classList.add('active'); }
        } else {
          link.classList.add('active');
        }
        return;
      }

      // Sub-category links all live on shop.html — match via their own data-page
      // values (tea / bundles / capsules) against the ?cat= param
      if (page === 'shop' && catParam && pg === catParam.toLowerCase()) {
        link.classList.add('active');
      }

      // Being on a product detail page means we came from Shop — keep Shop lit
      if (page === 'product' && pg === 'shop') {
        link.classList.add('active');
      }
    });

    // Search form
    const searchForm  = $('#header-search-form');
    const searchInput = $('#header-search-input');
    if (searchForm && searchInput) {
      searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const q = searchInput.value.trim();
        if (q) window.location.href = `shop.html?q=${encodeURIComponent(q)}`;
      });
    }

    // Update cart badge
    CartManager.updateCountBadge();

    // Footer year
    const yearEl = $('#footer-year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // Footer newsletter
    const footerForm = $('#footer-newsletter-form');
    if (footerForm) {
      footerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = footerForm.querySelector('input[type="email"]');
        if (input.value) {
          Toast.show('Thank you for subscribing!', 'success', 4000);
          input.value = '';
        }
      });
    }
  }

  return { init };
})();

/* ─── HOME PAGE ─────────────────────────────────────────────  */

const HomePage = (() => {

  function init() {
    renderFeatured();
    renderNew();
    initNewsletter();
  }

  function renderFeatured() {
    const container = $('#featured-products');
    if (!container) return;
    const featured = getProducts().filter(p => p.badge === 'Bestseller').slice(0, 4);
    ProductRenderer.renderGrid(container, featured);
  }

  function renderNew() {
    const container = $('#new-products');
    if (!container) return;
    const newItems = getProducts().filter(p => p.badge === 'New').slice(0, 4);
    if (newItems.length === 0) {
      container.closest('section')?.remove();
      return;
    }
    ProductRenderer.renderGrid(container, newItems);
  }

  function initNewsletter() {
    const form = $('#hero-newsletter-form');
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input');
      if (input.value) {
        Toast.show('Thank you for subscribing!', 'success', 4000);
        input.value = '';
      }
    });
  }

  return { init };
})();

/* ─── SHOP PAGE ─────────────────────────────────────────────  */

const ShopPage = (() => {

  let activeFilters = {
    categories:  [],
    forms:       [],
    conditions:  [],
    priceMin:    null,
    priceMax:    null,
    search:      '',
    sort:        'default',
  };

  function init() {
    // CRITICAL FIX: Reset all filters on initialization
    // Ensures clean state when returning to shop after cart operations
    activeFilters = {
      categories:  [],
      forms:       [],
      conditions:  [],
      priceMin:    null,
      priceMax:    null,
      search:      '',
      sort:        'default',
    };

    readParamsFromURL();
    attachFilterListeners();
    attachSortListener();
    attachClearFilters();
    attachMobileSidebar();
    attachPageVisibilityHandler();
    render();
  }

  function attachPageVisibilityHandler() {
    // CRITICAL FIX: Handle BFCache restoration
    // When user navigates back to shop page, ensure products re-render
    window.addEventListener('pageshow', (event) => {
      // Only re-render if this is the shop page and coming from bfcache
      if (currentPage() === 'shop' && event.persisted) {
        render();
      }
    });

    // Also handle regular visibility changes
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && currentPage() === 'shop') {
        render();
      }
    });

    // CRITICAL FIX: Listen for cart updates
    // If cart is cleared or modified, ensure product list stays synchronized
    window.addEventListener('cartUpdated', () => {
      // Force re-render of cart upsell products (cart-dependent items)
      if (currentPage() === 'shop') {
        // Products themselves don't depend on cart, but upsell section might
        // Keep this listener for potential future enhancements
      }
    });
  }

  function readParamsFromURL() {
    const cat = getParam('cat');
    const q   = getParam('q');

    if (cat) {
      activeFilters.categories = [cat];
      const checkbox = document.querySelector(`input[name="category"][value="${cat}"]`);
      if (checkbox) checkbox.checked = true;
    }

    if (q) {
      activeFilters.search = q.toLowerCase();
    }
  }

  function attachFilterListeners() {
    // Category checkboxes
    $$('input[name="category"]').forEach(cb => {
      cb.addEventListener('change', () => {
        activeFilters.categories = $$('input[name="category"]:checked').map(c => c.value);
        render();
      });
    });

    // Form checkboxes
    $$('input[name="form"]').forEach(cb => {
      cb.addEventListener('change', () => {
        activeFilters.forms = $$('input[name="form"]:checked').map(c => c.value);
        render();
      });
    });

    // Condition checkboxes
    $$('input[name="condition"]').forEach(cb => {
      cb.addEventListener('change', () => {
        activeFilters.conditions = $$('input[name="condition"]:checked').map(c => c.value);
        render();
      });
    });

    // Price
    const priceMin = $('#price-min');
    const priceMax = $('#price-max');
    const onPrice = debounce(() => {
      activeFilters.priceMin = priceMin.value ? parseFloat(priceMin.value) : null;
      activeFilters.priceMax = priceMax.value ? parseFloat(priceMax.value) : null;
      render();
    }, 400);
    if (priceMin) priceMin.addEventListener('input', onPrice);
    if (priceMax) priceMax.addEventListener('input', onPrice);

    // Sidebar collapsible groups
    $$('.filter-group__title').forEach(btn => {
      btn.addEventListener('click', () => {
        btn.closest('.filter-group').classList.toggle('collapsed');
        btn.setAttribute('aria-expanded',
          btn.closest('.filter-group').classList.contains('collapsed') ? 'false' : 'true'
        );
      });
    });

    // Reset inline button (no products state)
    const resetInline = $('#reset-filters-inline');
    if (resetInline) resetInline.addEventListener('click', clearAllFilters);
  }

  function attachSortListener() {
    const sortSel = $('#sort-select');
    if (sortSel) {
      sortSel.addEventListener('change', () => {
        activeFilters.sort = sortSel.value;
        render();
      });
    }
  }

  function attachClearFilters() {
    const clearBtn = $('#clear-filters');
    if (clearBtn) clearBtn.addEventListener('click', clearAllFilters);
  }

  function clearAllFilters() {
    // CRITICAL FIX: Completely reset filter state
    // Ensures products display when returning from cart operations
    activeFilters = {
      categories: [],
      forms:      [],
      conditions: [],
      priceMin:   null,
      priceMax:   null,
      search:     '',
      sort:       'default'
    };

    // Clear all UI checkboxes
    $$('input[type="checkbox"]').forEach(cb => cb.checked = false);
    
    // Clear price inputs
    const pm = $('#price-min'); if (pm) pm.value = '';
    const px = $('#price-max'); if (px) px.value = '';
    
    // Reset sort dropdown
    const ss = $('#sort-select'); if (ss) ss.value = 'default';
    
    render();
  }

  function attachMobileSidebar() {
    const toggleBtn  = $('#filter-toggle-btn');
    const sidebar    = $('#filter-sidebar');
    const overlay    = $('#sidebar-overlay');

    const open  = () => { sidebar?.classList.add('open'); overlay?.classList.add('active'); toggleBtn?.setAttribute('aria-expanded','true'); };
    const close = () => { sidebar?.classList.remove('open'); overlay?.classList.remove('active'); toggleBtn?.setAttribute('aria-expanded','false'); };

    toggleBtn?.addEventListener('click', open);
    overlay?.addEventListener('click', close);
  }

  function applyFilters(list) {
    return list.filter(p => {
      if (activeFilters.categories.length && !activeFilters.categories.includes(p.category)) return false;
      if (activeFilters.forms.length      && !activeFilters.forms.includes(p.form))           return false;
      if (activeFilters.conditions.length && !activeFilters.conditions.includes(p.condition)) return false;
      if (activeFilters.priceMin !== null  && p.price < activeFilters.priceMin)               return false;
      if (activeFilters.priceMax !== null  && p.price > activeFilters.priceMax)               return false;
      if (activeFilters.search) {
        const haystack = `${p.name} ${p.shortDescription} ${p.condition} ${p.category}`.toLowerCase();
        if (!haystack.includes(activeFilters.search)) return false;
      }
      return true;
    });
  }

  function applySort(list) {
    const sorted = [...list];
    const s = activeFilters.sort;
    if (s === 'price-asc')   sorted.sort((a,b) => a.price - b.price);
    if (s === 'price-desc')  sorted.sort((a,b) => b.price - a.price);
    if (s === 'name-asc')    sorted.sort((a,b) => a.name.localeCompare(b.name));
    if (s === 'bestseller')  sorted.sort((a,b) => (b.badge === 'Bestseller' ? 1 : 0) - (a.badge === 'Bestseller' ? 1 : 0));
    return sorted;
  }

  function updateActiveFilterTags() {
    const container = $('#active-filters');
    if (!container) return;
    container.innerHTML = '';

    const add = (label, onRemove) => {
      const tag = document.createElement('div');
      tag.className = 'active-filter-tag';
      tag.setAttribute('role', 'listitem');
      tag.innerHTML = `<span>${label}</span><button aria-label="Remove filter: ${label}">${Icon.svg('x', 'icon active-filter-tag__remove-icon')}</button>`;
      tag.querySelector('button').addEventListener('click', onRemove);
      container.appendChild(tag);
    };

    activeFilters.categories.forEach(v => add(v, () => {
      activeFilters.categories = activeFilters.categories.filter(c => c !== v);
      const cb = document.querySelector(`input[name="category"][value="${v}"]`);
      if (cb) cb.checked = false;
      render();
    }));

    activeFilters.forms.forEach(v => add(v, () => {
      activeFilters.forms = activeFilters.forms.filter(f => f !== v);
      const cb = document.querySelector(`input[name="form"][value="${v}"]`);
      if (cb) cb.checked = false;
      render();
    }));

    activeFilters.conditions.forEach(v => add(v, () => {
      activeFilters.conditions = activeFilters.conditions.filter(c => c !== v);
      const cb = document.querySelector(`input[name="condition"][value="${v}"]`);
      if (cb) cb.checked = false;
      render();
    }));

    if (activeFilters.search) add(`Search: "${activeFilters.search}"`, () => {
      activeFilters.search = '';
      render();
    });

    container.style.display = container.children.length ? 'flex' : 'none';
  }

  function render() {
    const container  = $('#shop-products');
    const noProducts = $('#no-products');
    const resultNum  = $('#result-num');

    if (!container) return;

    let filtered = applyFilters(getProducts());
    let sorted   = applySort(filtered);

    updateActiveFilterTags();

    if (resultNum) resultNum.textContent = sorted.length;

    if (sorted.length === 0) {
      container.innerHTML = '';
      if (noProducts) noProducts.style.display = 'block';
    } else {
      if (noProducts) noProducts.style.display = 'none';
      ProductRenderer.renderGrid(container, sorted);
    }
  }

  return { init };
})();

/* ─── PRODUCT DETAIL PAGE ─────────────────────────────────── */

const ProductDetailPage = (() => {

  let currentProduct = null;

  function init() {
    const id = parseInt(getParam('id'));
    if (!id) { window.location.href = 'shop.html'; return; }

    currentProduct = getProducts().find(p => p.id === id);
    if (!currentProduct) { window.location.href = 'shop.html'; return; }

    populatePage();
    initTabs();
    initQtySelector();
    initAddToCart();
    renderRelated();
  }

  function populatePage() {
    const p = currentProduct;

    // Page title
    document.title = `${p.name} — Natural Herbal Clinic`;

    // Breadcrumb
    const bc = $('#pd-breadcrumb'); if (bc) bc.textContent = p.name;

    // Main image
    const mainImg = $('#pd-main-image');
    if (mainImg) { mainImg.src = p.image; mainImg.alt = p.name; }

    // Thumbs (use same image with slight variations to simulate gallery)
    const thumbsContainer = $('#pd-thumbs');
    if (thumbsContainer) {
      thumbsContainer.innerHTML = '';
      [p.image, p.image, p.image, p.image].forEach((src, i) => {
        const div = document.createElement('div');
        div.className = `product-gallery__thumb${i === 0 ? ' active' : ''}`;
        div.setAttribute('role', 'listitem');
        div.innerHTML = `<img src="${src}" alt="${p.name} - view ${i+1}" loading="lazy"/>`;
        div.addEventListener('click', () => {
          if (mainImg) { mainImg.src = src; }
          $$('.product-gallery__thumb').forEach(t => t.classList.remove('active'));
          div.classList.add('active');
        });
        thumbsContainer.appendChild(div);
      });
    }

    // Badges
    const badgeRow = $('#pd-badge-row');
    if (badgeRow) {
      badgeRow.innerHTML = p.badge
        ? `<span class="product-info__badge">${p.badge}</span> <span class="product-info__category-tag">${p.category}</span>`
        : `<span class="product-info__category-tag">${p.category}</span>`;
    }

    // Title, price, short desc
    const titleEl = $('#pd-title'); if (titleEl) titleEl.textContent = p.name;
    const priceEl = $('#pd-price'); if (priceEl) priceEl.textContent = formatPrice(p.price);
    const sdEl    = $('#pd-short-desc'); if (sdEl) sdEl.textContent = p.shortDescription;

    // Review count (randomized plausible number)
    const rc = $('#pd-rating-count');
    const reviewCount = 24 + (p.id * 7 % 30);
    if (rc) rc.textContent = `(${reviewCount} reviews)`;

    // Description tab
    const desc = $('#pd-description');
    if (desc) desc.textContent = p.description;

    // Benefits
    const benUl = $('#pd-benefits');
    if (benUl) {
      benUl.innerHTML = p.benefits.map(b => `<li>${b}</li>`).join('');
    }

    // Ingredients
    const ingDiv = $('#pd-ingredients');
    if (ingDiv) {
      ingDiv.innerHTML = p.ingredients.map(i => `<span class="ingredient-tag">${i}</span>`).join('');
    }

    // Usage
    const usageDiv = $('#pd-usage');
    if (usageDiv) usageDiv.textContent = p.usage;
  }

  function initTabs() {
    $$('.tabs__btn').forEach(btn => {
      btn.addEventListener('click', () => {
        $$('.tabs__btn').forEach(b => { b.classList.remove('active'); b.setAttribute('aria-selected','false'); });
        $$('.tabs__panel').forEach(p => p.classList.remove('active'));

        btn.classList.add('active');
        btn.setAttribute('aria-selected','true');
        const panel = $(`#tab-${btn.dataset.tab}`);
        if (panel) panel.classList.add('active');
      });
    });
  }

  function initQtySelector() {
    const qtyInput = $('#pd-qty');
    const incBtn   = $('#qty-increment');
    const decBtn   = $('#qty-decrement');

    if (!qtyInput) return;

    incBtn?.addEventListener('click', () => {
      const v = parseInt(qtyInput.value) || 1;
      qtyInput.value = Math.min(v + 1, 99);
    });

    decBtn?.addEventListener('click', () => {
      const v = parseInt(qtyInput.value) || 1;
      qtyInput.value = Math.max(v - 1, 1);
    });

    qtyInput.addEventListener('change', () => {
      const v = parseInt(qtyInput.value);
      if (isNaN(v) || v < 1) qtyInput.value = 1;
      if (v > 99) qtyInput.value = 99;
    });
  }

  function initAddToCart() {
    const addBtn = $('#pd-add-to-cart');
    if (!addBtn || !currentProduct) return;

    addBtn.addEventListener('click', () => {
      const qty = parseInt($('#pd-qty')?.value || 1);
      CartManager.addItem(currentProduct.id, qty);
      addBtn.innerHTML = `${Icon.svg('check', 'icon')} Added to Cart`;
      addBtn.style.background = '#15803d';
      setTimeout(() => {
        addBtn.innerHTML = `${Icon.svg('cart', 'icon')} Add to Cart`;
        addBtn.style.background = '';
      }, 2000);
    });
  }

  function renderRelated() {
    const container = $('#related-products');
    if (!container || !currentProduct) return;

    const related = getProducts()
      .filter(p => p.id !== currentProduct.id &&
        (p.category === currentProduct.category || p.condition === currentProduct.condition))
      .slice(0, 4);

    ProductRenderer.renderGrid(container, related);
  }

  return { init };
})();

/* ─── CART PAGE ──────────────────────────────────────────── */

const CartPage = (() => {

  let appliedDiscount = 0;

  function init() {
    render();
    initPromoCode();
    initCheckout();
    initClearCart();
    renderUpsells();

    window.addEventListener('cartUpdated', () => {
      render();
      renderUpsells();
    });
  }

  function render() {
    const cart         = CartManager.getCart();
    const emptyEl      = $('#cart-empty');
    const hasItemsEl   = $('#cart-has-items');
    const itemsList    = $('#cart-items-list');
    const countLabel   = $('#cart-item-count-label');

    if (!itemsList) return;

    if (cart.length === 0) {
      if (emptyEl)    emptyEl.style.display    = 'block';
      if (hasItemsEl) hasItemsEl.style.display = 'none';
    } else {
      if (emptyEl)    emptyEl.style.display    = 'none';
      if (hasItemsEl) hasItemsEl.style.display = 'block';
      if (countLabel) countLabel.textContent   = `${cart.reduce((s,i)=>s+i.quantity,0)} item${cart.length === 1 ? '' : 's'}`;

      itemsList.innerHTML = '';
      cart.forEach(item => itemsList.appendChild(createCartItemEl(item)));
    }

    updateSummary(cart);
  }

  function createCartItemEl(item) {
    const el = document.createElement('div');
    el.className = 'cart-item';
    el.dataset.id = item.id;
    el.innerHTML = `
      <div class="cart-item__image">
        <a href="product-detail.html?id=${item.id}">
          <img src="${item.image}" alt="${item.name}" loading="lazy"/>
        </a>
      </div>
      <div class="cart-item__info">
        <h3 class="cart-item__name">
          <a href="product-detail.html?id=${item.id}">${item.name}</a>
        </h3>
        <p class="cart-item__meta">${item.category}</p>
        <p class="cart-item__price">${formatPrice(item.price)} each</p>
        <div class="qty-selector" style="width:fit-content;margin-top:8px" role="group" aria-label="Quantity for ${item.name}">
          <button class="qty-decrement" data-id="${item.id}" aria-label="Decrease quantity">−</button>
          <input class="qty-selector__val" type="number" value="${item.quantity}" min="1" max="99"
            data-id="${item.id}" aria-label="Quantity" style="width:44px;font-size:.875rem"/>
          <button class="qty-increment" data-id="${item.id}" aria-label="Increase quantity">+</button>
        </div>
      </div>
      <div class="cart-item__controls">
        <span class="cart-item__total">${formatPrice(item.price * item.quantity)}</span>
        <button class="cart-item__remove" data-id="${item.id}" aria-label="Remove ${item.name} from cart">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
          Remove
        </button>
      </div>
    `;

    // Decrement
    el.querySelector('.qty-decrement').addEventListener('click', () => {
      const qty = item.quantity - 1;
      if (qty < 1) {
        CartManager.removeItem(item.id);
      } else {
        CartManager.updateQuantity(item.id, qty);
      }
    });

    // Increment
    el.querySelector('.qty-increment').addEventListener('click', () => {
      CartManager.updateQuantity(item.id, item.quantity + 1);
    });

    // Input change
    el.querySelector('.qty-selector__val').addEventListener('change', (e) => {
      const v = parseInt(e.target.value);
      if (!isNaN(v) && v >= 1) CartManager.updateQuantity(item.id, v);
    });

    // Remove
    el.querySelector('.cart-item__remove').addEventListener('click', () => {
      CartManager.removeItem(item.id);
    });

    return el;
  }

  function updateSummary(cart) {
    const subtotal     = cart.reduce((s,i) => s + i.price * i.quantity, 0);
    const shipping     = subtotal >= FREE_SHIP_THRESHOLD ? 0 : 5.99;
    const discountAmt  = subtotal * appliedDiscount;
    const total        = subtotal + shipping - discountAmt;

    const els = {
      sub:      $('#summary-subtotal'),
      ship:     $('#summary-shipping'),
      disc:     $('#summary-discount'),
      tot:      $('#summary-total'),
      progress: $('#shipping-progress-bar'),
      progText: $('#shipping-progress-text'),
      amtFree:  $('#amount-to-free'),
    };

    if (els.sub)  els.sub.textContent  = formatPrice(subtotal);
    if (els.ship) els.ship.innerHTML   = shipping === 0
      ? '<span class="summary-amount--free">FREE</span>'
      : formatPrice(shipping);
    if (els.disc) els.disc.textContent = appliedDiscount > 0 ? `−${formatPrice(discountAmt)}` : '—';
    if (els.tot)  els.tot.textContent  = formatPrice(Math.max(0, total));

    // Shipping progress bar
    if (els.progress) {
      const pct = Math.min((subtotal / FREE_SHIP_THRESHOLD) * 100, 100);
      els.progress.style.width = `${pct}%`;
    }
    if (els.progText && els.amtFree) {
      if (subtotal >= FREE_SHIP_THRESHOLD) {
        els.progText.innerHTML = `${Icon.svg('truck', 'icon shipping-progress__icon')} You qualify for <strong>free shipping!</strong>`;
      } else {
        els.amtFree.textContent = formatPrice(FREE_SHIP_THRESHOLD - subtotal);
      }
    }
  }

  function initPromoCode() {
    const form  = $('#promo-form');
    const input = $('#promo-input');
    if (!form || !input) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const code = input.value.trim().toUpperCase();
      if (VALID_PROMO[code]) {
        appliedDiscount = VALID_PROMO[code];
        Toast.show(`Promo code <strong>${code}</strong> applied — ${appliedDiscount * 100}% off!`, 'success');
        input.value = '';
        updateSummary(CartManager.getCart());
      } else {
        Toast.show('Invalid promo code. Try TALES10 or WELLNESS20', 'error');
      }
    });
  }

  function initCheckout() {
    const btn = $('#checkout-btn');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const cart = CartManager.getCart();
      if (cart.length === 0) {
        Toast.show('Your cart is empty', 'error');
        return;
      }
      Toast.show('Redirecting to secure checkout...', 'success', 3000);
      // In production this would redirect to payment processor
    });
  }

  function initClearCart() {
    const btn = $('#clear-cart-btn');
    if (!btn) return;
    btn.addEventListener('click', () => {
      if (CartManager.getCart().length === 0) return;
      if (confirm('Remove all items from your cart?')) CartManager.clear();
    });
  }

  function renderUpsells() {
    const container = $('#cart-upsell');
    if (!container) return;
    const cart = CartManager.getCart();
    const cartIds = cart.map(i => i.id);
    const pool  = getProducts().filter(p => !cartIds.includes(p.id));
    const picks = shuffleArray(pool).slice(0, 3);
    ProductRenderer.renderGrid(container, picks);
  }

  return { init };
})();

/* ─── DEBOUNCE / SHUFFLE ─────────────────────────────────── */

function debounce(fn, ms) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}

function shuffleArray(arr) {
  return [...arr].sort(() => Math.random() - .5);
}

/* ─── BOOTSTRAP ──────────────────────────────────────────── */

async function bootstrap() {
  // 1. Inject shared components
  await ComponentLoader.inject();

  // 2. Init header (post-inject)
  HeaderController.init();

  // 3. Init scroll animations
  AnimationManager.init();

  // 3.1 Init trust bar mobile animation
  TrustBarAnimation.init();

  // 4. Route to page-specific module
  const page = currentPage();

  if (page === 'index')   HomePage.init();
  if (page === 'shop')    ShopPage.init();
  if (page === 'product') ProductDetailPage.init();
  if (page === 'cart')    CartPage.init();
}

// DOMContentLoaded guard
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}

