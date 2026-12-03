(() => {
  const DATA = window.DEALPULSE_DATA;
  const DEFAULT_TITLE = 'DealPulse — Local Deals, Experiences, Dining & Getaways';
  const STORAGE_KEYS = {
    cart: 'dealpulse_cart_v1',
    wishlist: 'dealpulse_wishlist_v1',
    vouchers: 'dealpulse_vouchers_v1',
    city: 'dealpulse_city_v1',
    user: 'dealpulse_user_v1',
    promo: 'dealpulse_promo_v1'
  };

  const state = {
    category: 'All',
    chip: 'all',
    collection: '',
    marketplace: '',
    search: '',
    sort: 'featured',
    city: loadStorage(STORAGE_KEYS.city, 'Chicago, IL'),
    cart: loadStorage(STORAGE_KEYS.cart, []),
    wishlist: loadStorage(STORAGE_KEYS.wishlist, []),
    vouchers: loadStorage(STORAGE_KEYS.vouchers, []),
    user: loadStorage(STORAGE_KEYS.user, null),
    promoCode: loadStorage(STORAGE_KEYS.promo, ''),
    visibleCount: 8,
    heroIndex: 0,
    checkoutStep: 'cart',
    activeDealId: null,
    detailOptionIdx: 0,
    detailQty: 1
  };

  function loadStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatMoney(amount) {
    return Number.isInteger(amount) ? `$${amount}` : `$${amount.toFixed(2)}`;
  }

  function calcDiscountPct(original, sale) {
    if (!original || original <= sale) return 0;
    return Math.round(((original - sale) / original) * 100);
  }

  function announce(message) {
    const announcer = document.getElementById('live-announcer');
    if (announcer) {
      announcer.textContent = '';
      requestAnimationFrame(() => {
        announcer.textContent = message;
      });
    }
  }

  function showToast(message) {
    const stack = document.getElementById('toast-stack');
    if (!stack) return;
    stack.innerHTML = '';
    const toast = document.createElement('div');
    toast.className = 'toast-item';
    toast.textContent = message;
    stack.appendChild(toast);
    announce(message);
    setTimeout(() => {
      if (toast.parentNode) toast.remove();
    }, 3000);
  }

  function setupDialogEnhancements() {
    const supportsClosedBy = 'closedBy' in HTMLDialogElement.prototype;
    const dialogs = document.querySelectorAll('dialog');
    for (const dialog of dialogs) {
      dialog.addEventListener('close', () => {
        dialog.returnValue = '';
      });

      if (!supportsClosedBy && dialog.getAttribute('closedby') === 'any') {
        let pressedOutside = false;
        const isOutside = (e) => {
          const r = dialog.getBoundingClientRect();
          return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
        };
        dialog.addEventListener('pointerdown', (e) => {
          pressedOutside = isOutside(e);
        });
        dialog.addEventListener('pointerup', (e) => {
          if (pressedOutside && isOutside(e)) dialog.close();
        });
      }
    }

    if (!('commandForElement' in HTMLButtonElement.prototype)) {
      document.addEventListener('click', (e) => {
        const btn = e.target.closest('button[command][commandfor]');
        if (!btn) return;
        const target = document.getElementById(btn.getAttribute('commandfor'));
        if (!target || typeof target.showModal !== 'function') return;
        const cmd = btn.getAttribute('command');
        if (cmd === 'show-modal' && !target.open) target.showModal();
        if (cmd === 'close' && target.open) target.close();
      });
    }

    if (!Object.hasOwn(HTMLElement.prototype, 'popover')) {
      const closeAllPopovers = () => {
        document.querySelectorAll('[popover].\\:popover-open').forEach((el) => {
          el.classList.remove(':popover-open');
        });
      };
      document.addEventListener('click', (e) => {
        const trigger = e.target.closest('[popovertarget]');
        if (trigger) {
          const target = document.getElementById(trigger.getAttribute('popovertarget'));
          if (!target) return;
          const action = trigger.getAttribute('popovertargetaction') || 'toggle';
          const isOpen = target.classList.contains(':popover-open');
          closeAllPopovers();
          if (action === 'show' || (action === 'toggle' && !isOpen)) {
            target.classList.add(':popover-open');
          }
          return;
        }
        if (!e.target.closest('[popover]')) {
          closeAllPopovers();
        }
      });
    }
  }

  function hidePopover(id) {
    const el = document.getElementById(id);
    if (!el) return;
    if (typeof el.hidePopover === 'function') {
      try {
        if (el.matches(':popover-open')) el.hidePopover();
      } catch {
        // Ignore
      }
    } else {
      el.classList.remove(':popover-open');
    }
  }

  function attachFallbackImages(root = document) {
    root.querySelectorAll('img[data-fallback-cat]').forEach((img) => {
      if (img.dataset.fallbackBound) return;
      img.dataset.fallbackBound = '1';
      img.addEventListener('error', () => {
        if (img.dataset.fallbackApplied) return;
        img.dataset.fallbackApplied = '1';
        img.src = DATA.getFallbackImage(img.dataset.fallbackCat, img.alt || 'DealPulse');
      });
    });
  }

  function renderCategories() {
    const strip = document.getElementById('category-strip');
    const popGrid = document.getElementById('categories-popover-grid');

    strip.innerHTML = DATA.categories
      .map(
        (cat) => `
      <li>
        <button type="button" class="category-pill-btn ${state.category === cat.id ? 'is-active' : ''}" data-category="${escapeHtml(cat.id)}">
          <span class="cat-icon" aria-hidden="true">${cat.icon}</span>
          <span>${escapeHtml(cat.label)}</span>
        </button>
      </li>
    `
      )
      .join('');

    popGrid.innerHTML = DATA.categories
      .map(
        (cat) => `
      <button type="button" class="popover-cat-btn" data-category="${escapeHtml(cat.id)}">
        <span class="cat-icon" aria-hidden="true">${cat.icon}</span>
        <span>${escapeHtml(cat.label)}</span>
      </button>
    `
      )
      .join('');
  }

  function renderCities() {
    const cityList = document.getElementById('city-list');
    cityList.innerHTML = DATA.cities
      .map(
        (city) => `
      <button type="button" class="city-option-btn ${state.city === city ? 'is-active' : ''}" data-city="${escapeHtml(city)}">
        ${escapeHtml(city)}
      </button>
    `
      )
      .join('');

    document.getElementById('current-city-label').textContent = state.city;
    document.getElementById('hero-city-name').textContent = state.city;
    document.getElementById('trending-city-name').textContent = state.city;
  }

  function getLeadOption(deal) {
    return deal.options[0];
  }

  function createDealCardMarkup(deal) {
    const opt = getLeadOption(deal);
    const pct = calcDiscountPct(opt.originalPrice, opt.salePrice);
    const isSaved = state.wishlist.includes(deal.id);
    const badgeClass =
      deal.badgeType === 'flash' ? 'is-flash' : deal.badgeType === 'green' ? 'is-green' : '';

    return `
      <article class="deal-card">
        <div class="deal-media">
          <button type="button" class="deal-card-link" data-open-deal="${escapeHtml(deal.id)}" aria-label="View deal: ${escapeHtml(deal.title)}">
            <img
              src="${escapeHtml(deal.image)}"
              alt="${escapeHtml(deal.title)}"
              width="400"
              height="250"
              loading="lazy"
              data-fallback-cat="${escapeHtml(deal.category)}"
            >
          </button>
          ${deal.badge ? `<span class="deal-badge ${badgeClass}">${escapeHtml(deal.badge)}</span>` : ''}
          <button
            type="button"
            class="wishlist-btn"
            data-toggle-wish="${escapeHtml(deal.id)}"
            aria-pressed="${isSaved ? 'true' : 'false'}"
            aria-label="${isSaved ? 'Remove from saved deals' : 'Save deal'}: ${escapeHtml(deal.merchant)}"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
            </svg>
          </button>
        </div>

        <button type="button" class="deal-card-link" data-open-deal="${escapeHtml(deal.id)}">
          <div class="deal-body">
            <div class="deal-merchant-row">
              <span class="deal-merchant">${escapeHtml(deal.merchant)} &bull; ${escapeHtml(deal.neighborhood)}</span>
              <span class="deal-distance">${deal.distanceMiles.toFixed(1)} mi</span>
            </div>
            <h3 class="deal-title">${escapeHtml(deal.title)}</h3>
            <div class="deal-rating-row">
              <span class="rating-stars" aria-hidden="true">&#9733;</span>
              <strong>${deal.rating.toFixed(1)}</strong>
              <span>(${deal.reviewCount.toLocaleString()})</span>
              <span class="deal-bought">${escapeHtml(deal.boughtLabel)}</span>
            </div>
          </div>
        </button>

        <div class="deal-footer">
          <div class="deal-pricing">
            <div class="price-line">
              <span class="price-original">${formatMoney(opt.originalPrice)}</span>
              <span class="price-sale">${formatMoney(opt.salePrice)}</span>
              <span class="discount-pill">${pct}% OFF</span>
            </div>
            ${
              deal.promoEligible
                ? `<span class="promo-extra-tag">Extra 20% off w/ PULSE20</span>`
                : `<span class="promo-extra-tag">Direct price lock</span>`
            }
          </div>
          <button type="button" class="quick-add-btn" data-quick-add="${escapeHtml(deal.id)}">+ Add</button>
        </div>
      </article>
    `;
  }

  function getFilteredDeals() {
    let items = [...DATA.deals];

    if (state.category !== 'All') {
      items = items.filter((d) => d.category === state.category);
    }

    if (state.collection) {
      items = items.filter((d) => d.collection === state.collection);
    }

    if (state.marketplace) {
      if (state.marketplace === 'USA') {
        items = items.filter((d) => d.neighborhood === 'Online USA');
      } else {
        items = items.filter((d) => d.merchant === state.marketplace);
      }
    }

    if (state.chip === 'under25') {
      items = items.filter((d) => getLeadOption(d).salePrice <= 25);
    } else if (state.chip === 'under50') {
      items = items.filter((d) => getLeadOption(d).salePrice <= 50);
    } else if (state.chip === 'topRated') {
      items = items.filter((d) => d.rating >= 4.7);
    } else if (state.chip === 'flash') {
      items = items.filter((d) => d.isFlash);
    } else if (state.chip === 'nearby') {
      items = items.filter((d) => d.distanceMiles <= 3.0);
    } else if (state.chip === 'saved') {
      items = items.filter((d) => state.wishlist.includes(d.id));
    }

    if (state.search.trim()) {
      const q = state.search.trim().toLowerCase();
      items = items.filter(
        (d) =>
          d.title.toLowerCase().includes(q) ||
          d.merchant.toLowerCase().includes(q) ||
          d.category.toLowerCase().includes(q) ||
          d.neighborhood.toLowerCase().includes(q)
      );
    }

    switch (state.sort) {
      case 'popular':
        items.sort((a, b) => b.boughtCount - a.boughtCount);
        break;
      case 'discount':
        items.sort((a, b) => {
          const pa = calcDiscountPct(getLeadOption(a).originalPrice, getLeadOption(a).salePrice);
          const pb = calcDiscountPct(getLeadOption(b).originalPrice, getLeadOption(b).salePrice);
          return pb - pa;
        });
        break;
      case 'price-asc':
        items.sort((a, b) => getLeadOption(a).salePrice - getLeadOption(b).salePrice);
        break;
      case 'price-desc':
        items.sort((a, b) => getLeadOption(b).salePrice - getLeadOption(a).salePrice);
        break;
      case 'rating':
        items.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
        break;
      default:
        break;
    }

    return items;
  }

  function renderMarketplaces() {
    const grid = document.getElementById('marketplaces-grid');
    if (!grid || !DATA.marketplaces) return;

    grid.innerHTML = DATA.marketplaces
      .map((mp) => {
        const count = DATA.deals.filter((d) => d.merchant === mp.name).length;
        return `
        <button type="button" class="marketplace-card" data-marketplace="${escapeHtml(mp.name)}">
          <span class="marketplace-emblem" style="background:${escapeHtml(mp.color)}; color:${escapeHtml(mp.textColor)};" aria-hidden="true">${escapeHtml(mp.short)}</span>
          <span class="marketplace-info">
            <span class="marketplace-name">${escapeHtml(mp.name)}</span>
            <span class="marketplace-meta">${count} coupon${count === 1 ? '' : 's'} &bull; ${escapeHtml(mp.tagline)}</span>
          </span>
        </button>
      `;
      })
      .join('');
  }

  function hasActiveFilterView() {
    return (
      state.category !== 'All' ||
      state.chip !== 'all' ||
      state.collection !== '' ||
      state.marketplace !== '' ||
      state.search.trim() !== '' ||
      state.sort !== 'featured'
    );
  }

  function renderDealsView() {
    const filteredSection = document.getElementById('filtered-section');
    const homepageModules = document.getElementById('homepage-modules');
    const filteredGrid = document.getElementById('filtered-grid');
    const emptyState = document.getElementById('empty-state');
    const resultsCount = document.getElementById('results-count');

    const filtered = getFilteredDeals();
    resultsCount.textContent = `${filtered.length} deal${filtered.length === 1 ? '' : 's'}`;

    document.querySelectorAll('.category-pill-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.category === state.category);
    });
    document.querySelectorAll('.filter-chip').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.chip === state.chip);
    });
    document.getElementById('sort-select').value = state.sort;

    if (hasActiveFilterView()) {
      filteredSection.hidden = false;
      homepageModules.hidden = true;

      const labelParts = [];
      if (state.marketplace) labelParts.push(state.marketplace === 'USA' ? 'All USA Marketplaces' : `${state.marketplace} Coupons`);
      if (state.search.trim()) labelParts.push(`"${state.search.trim()}"`);
      if (state.category !== 'All') labelParts.push(state.category);
      if (state.collection) labelParts.push(state.collection.replace('-', ' '));
      if (state.chip !== 'all') labelParts.push(state.chip);

      document.getElementById('filtered-heading').textContent =
        labelParts.length > 0 ? `Results for ${labelParts.join(' • ')}` : 'Sorted Local Deals';
      document.getElementById('filtered-subheading').textContent =
        `${filtered.length} verified deal${filtered.length === 1 ? '' : 's'} in ${state.city}`;

      if (filtered.length === 0) {
        filteredGrid.innerHTML = '';
        emptyState.hidden = false;
      } else {
        emptyState.hidden = true;
        filteredGrid.innerHTML = filtered.map(createDealCardMarkup).join('');
        attachFallbackImages(filteredGrid);
      }
      return;
    }

    filteredSection.hidden = true;
    homepageModules.hidden = false;

    const flashDeals = DATA.deals.filter((d) => d.isFlash).slice(0, 4);
    const trendingDeals = DATA.deals.filter((d) => d.isTrending).slice(0, 4);
    const featuredStores = ['Amazon', 'Walmart', 'Target', 'Best Buy', 'Costco', 'eBay', 'The Home Depot', 'Sephora'];
    const marketplaceDeals = featuredStores
      .map((store) => DATA.deals.find((d) => d.merchant === store))
      .filter(Boolean);
    const moreDeals = DATA.deals.slice(0, state.visibleCount);

    const flashGrid = document.getElementById('flash-deals-grid');
    const trendingGrid = document.getElementById('trending-deals-grid');
    const mpDealsGrid = document.getElementById('marketplace-deals-grid');
    const allGrid = document.getElementById('all-deals-grid');

    flashGrid.innerHTML = flashDeals.map(createDealCardMarkup).join('');
    trendingGrid.innerHTML = trendingDeals.map(createDealCardMarkup).join('');
    if (mpDealsGrid) {
      mpDealsGrid.innerHTML = marketplaceDeals.map(createDealCardMarkup).join('');
      attachFallbackImages(mpDealsGrid);
    }
    allGrid.innerHTML = moreDeals.map(createDealCardMarkup).join('');

    attachFallbackImages(flashGrid);
    attachFallbackImages(trendingGrid);
    attachFallbackImages(allGrid);

    const loadMoreBtn = document.getElementById('load-more-btn');
    const remaining = Math.max(0, DATA.deals.length - state.visibleCount);
    document.getElementById('load-more-wrap').hidden = remaining === 0;
    if (loadMoreBtn && remaining > 0) {
      loadMoreBtn.textContent = `Show More Deals (${remaining} more)`;
    }
  }

  // Full-Page Deal Detail Routing & Rendering
  function openDealPage(dealId, updateHash = true) {
    const deal = DATA.deals.find((d) => d.id === dealId);
    if (!deal) return;

    state.activeDealId = dealId;
    state.detailOptionIdx = 0;
    state.detailQty = 1;

    document.getElementById('storefront-view').hidden = true;
    const detailPage = document.getElementById('deal-detail-page');
    detailPage.hidden = false;

    renderDealDetailPage();
    document.title = `${deal.merchant} — ${deal.title} | DealPulse`;

    if (updateHash) {
      history.pushState({ dealId }, '', `#deal=${encodeURIComponent(dealId)}`);
    }

    window.scrollTo({ top: 0, behavior: 'instant' });
    const heading = document.getElementById('detail-page-title');
    if (heading) heading.focus();
  }

  function closeDealPage(updateHash = true) {
    if (!state.activeDealId) return;
    state.activeDealId = null;

    document.getElementById('deal-detail-page').hidden = true;
    document.getElementById('storefront-view').hidden = false;
    document.title = DEFAULT_TITLE;

    if (updateHash && window.location.hash.startsWith('#deal=')) {
      history.pushState({}, '', window.location.pathname + window.location.search);
    }

    renderDealsView();
  }

  function renderDealDetailPage() {
    const deal = DATA.deals.find((d) => d.id === state.activeDealId);
    if (!deal) return;

    const container = document.getElementById('deal-detail-page');
    const activeOpt = deal.options[state.detailOptionIdx] || deal.options[0];
    const pct = calcDiscountPct(activeOpt.originalPrice, activeOpt.salePrice);
    const totalSale = activeOpt.salePrice * state.detailQty;
    const totalOriginal = activeOpt.originalPrice * state.detailQty;
    const totalSaved = totalOriginal - totalSale;
    const isSaved = state.wishlist.includes(deal.id);
    const details = DATA.getMerchantDetails(deal, state.city);

    const similarDeals = DATA.deals
      .filter((d) => d.id !== deal.id && (d.category === deal.category || d.collection === deal.collection))
      .slice(0, 4);

    container.innerHTML = `
      <div class="container">
        <div class="detail-breadcrumb-bar">
          <nav class="breadcrumb-trail" aria-label="Breadcrumb">
            <button type="button" class="breadcrumb-link" id="detail-back-home">Home</button>
            <span aria-hidden="true">/</span>
            <button type="button" class="breadcrumb-link" data-detail-cat="${escapeHtml(deal.category)}">${escapeHtml(deal.category)}</button>
            <span aria-hidden="true">/</span>
            <span>${escapeHtml(deal.merchant)}</span>
          </nav>
          <button type="button" class="btn-outline-sm" id="detail-back-btn">&larr; Back to Deals</button>
        </div>

        <div class="detail-layout">
          <div class="detail-main-col">
            <div class="detail-header-block">
              <div class="detail-meta-strip">
                <strong>${escapeHtml(deal.merchant)}</strong>
                <span>&bull; ${escapeHtml(deal.neighborhood)} (${deal.distanceMiles.toFixed(1)} mi away)</span>
                <span>&bull; <span class="rating-stars" aria-hidden="true">&#9733;</span> <strong>${deal.rating.toFixed(1)}</strong> (${deal.reviewCount.toLocaleString()} reviews)</span>
                <span>&bull; ${escapeHtml(deal.boughtLabel)}</span>
              </div>
              <h1 id="detail-page-title" tabindex="-1">${escapeHtml(deal.title)}</h1>
            </div>

            <div class="detail-gallery-card">
              <img
                src="${escapeHtml(deal.image)}"
                alt="${escapeHtml(deal.title)}"
                width="960"
                height="540"
                data-fallback-cat="${escapeHtml(deal.category)}"
              >
              ${deal.badge ? `<span class="deal-badge ${deal.badgeType === 'flash' ? 'is-flash' : deal.badgeType === 'green' ? 'is-green' : ''}">${escapeHtml(deal.badge)}</span>` : ''}
              <button
                type="button"
                class="wishlist-btn"
                data-toggle-wish="${escapeHtml(deal.id)}"
                aria-pressed="${isSaved ? 'true' : 'false'}"
                aria-label="${isSaved ? 'Remove from saved deals' : 'Save deal'}: ${escapeHtml(deal.merchant)}"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
                </svg>
              </button>
            </div>

            <article class="detail-content-card">
              <h2>About This Deal</h2>
              <p>${escapeHtml(details.overview)}</p>
              <h3>What You Get</h3>
              <ul>
                ${deal.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
              </ul>
            </article>

            <article class="detail-content-card">
              <h2>The Fine Print &amp; Redemption</h2>
              <p>${escapeHtml(deal.finePrint)}</p>
              <div class="merchant-info-grid">
                <div class="merchant-info-box">
                  <strong>Location</strong>
                  <span>${escapeHtml(details.address)}</span>
                </div>
                <div class="merchant-info-box">
                  <strong>Merchant Hours</strong>
                  <span>${escapeHtml(details.hours)}</span>
                </div>
              </div>
            </article>

            <article class="detail-content-card">
              <h2>Verified Customer Reviews</h2>
              <div class="reviews-summary">
                <div class="reviews-big-score">
                  <strong>${deal.rating.toFixed(1)}</strong>
                  <span>${deal.reviewCount.toLocaleString()} verified ratings</span>
                </div>
                <div class="reviews-bars">
                  <div class="review-bar-row"><span>5 &#9733;</span><div class="review-bar-track"><div class="review-bar-fill" style="inline-size: 86%"></div></div><span>86%</span></div>
                  <div class="review-bar-row"><span>4 &#9733;</span><div class="review-bar-track"><div class="review-bar-fill" style="inline-size: 11%"></div></div><span>11%</span></div>
                  <div class="review-bar-row"><span>3 &#9733;</span><div class="review-bar-track"><div class="review-bar-fill" style="inline-size: 3%"></div></div><span>3%</span></div>
                </div>
              </div>
              <div class="reviews-list">
                ${details.reviews
                  .map(
                    (rev) => `
                  <div class="review-item">
                    <div class="review-item-head">
                      <strong>${escapeHtml(rev.author)} &bull; <span class="rating-stars">${'&#9733;'.repeat(rev.rating)}</span></strong>
                      <span class="deal-bought">${escapeHtml(rev.date)}</span>
                    </div>
                    <p>${escapeHtml(rev.text)}</p>
                  </div>
                `
                  )
                  .join('')}
              </div>
            </article>
          </div>

          <aside class="detail-sidebar" aria-label="Purchase options">
            <div class="detail-buy-card">
              <h2>Select Deal Option</h2>
              <div class="deal-options-list" role="radiogroup" aria-label="Deal options">
                ${deal.options
                  .map((opt, idx) => {
                    const oPct = calcDiscountPct(opt.originalPrice, opt.salePrice);
                    return `
                    <button
                      type="button"
                      class="deal-option-card ${idx === state.detailOptionIdx ? 'is-selected' : ''}"
                      data-select-option="${idx}"
                    >
                      <div>
                        <div class="deal-option-name">${escapeHtml(opt.label)}</div>
                        <div class="deal-option-sub">${escapeHtml(opt.sublabel)}</div>
                      </div>
                      <div class="deal-option-price">
                        <span class="price-original">${formatMoney(opt.originalPrice)}</span>
                        <strong class="price-sale">${formatMoney(opt.salePrice)}</strong>
                        <div class="discount-pill">${oPct}% OFF</div>
                      </div>
                    </button>
                  `;
                  })
                  .join('')}
              </div>

              <div class="deal-pricing">
                <div class="price-line">
                  <span class="price-original">${formatMoney(totalOriginal)}</span>
                  <span class="price-sale">${formatMoney(totalSale)}</span>
                  <span class="discount-pill">Save ${formatMoney(totalSaved)} (${pct}% OFF)</span>
                </div>
                ${
                  deal.promoEligible
                    ? `<span class="promo-extra-tag">Extra 20% off with code <code>PULSE20</code> at checkout</span>`
                    : `<span class="promo-extra-tag">Guaranteed lowest local rate</span>`
                }
              </div>

              <div class="deal-modal-cta">
                <div class="qty-stepper" aria-label="Quantity">
                  <button type="button" id="detail-qty-minus" aria-label="Decrease quantity">&minus;</button>
                  <span id="detail-qty-val">${state.detailQty}</span>
                  <button type="button" id="detail-qty-plus" aria-label="Increase quantity">+</button>
                </div>
                <span class="deal-distance">${escapeHtml(deal.boughtLabel)}</span>
              </div>

              <div class="detail-cta-stack">
                <button type="button" class="btn-primary-lg full-width" id="detail-buy-now">Buy Now</button>
                <button type="button" class="btn-outline full-width" id="detail-add-cart">Add to Cart</button>
              </div>

              <div class="detail-guarantee-list">
                <span>&#10003; Instant digital voucher in My Vouchers</span>
                <span>&#10003; Free 3-day cancellation on unredeemed deals</span>
                <span>&#10003; Verified merchant &amp; mobile check-in</span>
              </div>
            </div>
          </aside>
        </div>

        ${
          similarDeals.length > 0
            ? `
          <div class="similar-deals-wrap">
            <h2>Similar Deals You Might Like</h2>
            <div class="deals-grid" id="similar-deals-grid">
              ${similarDeals.map(createDealCardMarkup).join('')}
            </div>
          </div>
        `
            : ''
        }
      </div>
    `;

    attachFallbackImages(container);
  }

  function updateHeaderBadges() {
    const wishBadge = document.getElementById('wishlist-badge');
    const cartBadge = document.getElementById('cart-badge');
    const signInBtn = document.getElementById('signin-open-btn');

    if (state.wishlist.length > 0) {
      wishBadge.hidden = false;
      wishBadge.textContent = state.wishlist.length;
    } else {
      wishBadge.hidden = true;
    }

    const totalCartQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
    cartBadge.textContent = totalCartQty;

    if (state.user) {
      signInBtn.textContent = `Hi, ${state.user.name.split(' ')[0]}`;
      signInBtn.classList.add('is-signed-in');
    } else {
      signInBtn.textContent = 'Sign In';
      signInBtn.classList.remove('is-signed-in');
    }
  }

  function toggleWishlist(dealId) {
    const idx = state.wishlist.indexOf(dealId);
    const deal = DATA.deals.find((d) => d.id === dealId);
    if (idx >= 0) {
      state.wishlist.splice(idx, 1);
      showToast(`Removed ${deal ? deal.merchant : 'deal'} from Saved`);
    } else {
      state.wishlist.push(dealId);
      showToast(`Saved ${deal ? deal.merchant : 'deal'} to your list`);
    }
    saveStorage(STORAGE_KEYS.wishlist, state.wishlist);
    updateHeaderBadges();
    if (state.activeDealId) {
      renderDealDetailPage();
    } else {
      renderDealsView();
    }
  }

  function addToCart(dealId, optionIdx = 0, qty = 1) {
    const deal = DATA.deals.find((d) => d.id === dealId);
    if (!deal) return;
    const opt = deal.options[optionIdx] || deal.options[0];
    const existing = state.cart.find((c) => c.dealId === dealId && c.optionIdx === optionIdx);
    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({
        dealId,
        optionIdx,
        qty,
        title: deal.title,
        merchant: deal.merchant,
        optionLabel: opt.label,
        salePrice: opt.salePrice,
        originalPrice: opt.originalPrice,
        promoEligible: deal.promoEligible,
        image: deal.image,
        category: deal.category
      });
    }
    saveStorage(STORAGE_KEYS.cart, state.cart);
    updateHeaderBadges();
    showToast(`Added "${opt.label}" to your cart`);
  }

  function calculateCartTotals() {
    let originalTotal = 0;
    let subtotal = 0;
    let promoEligibleSubtotal = 0;

    for (const item of state.cart) {
      originalTotal += item.originalPrice * item.qty;
      subtotal += item.salePrice * item.qty;
      if (item.promoEligible) {
        promoEligibleSubtotal += item.salePrice * item.qty;
      }
    }

    let promoDiscount = 0;
    const promo = DATA.promoCodes[state.promoCode];
    if (promo) {
      if (promo.type === 'percent') {
        promoDiscount = Number(((promoEligibleSubtotal * promo.value) / 100).toFixed(2));
      } else if (promo.type === 'flat' && subtotal >= promo.minSubtotal) {
        promoDiscount = promo.value;
      }
    }

    const total = Math.max(0, Number((subtotal - promoDiscount).toFixed(2)));
    const totalSavings = Number((originalTotal - total).toFixed(2));
    return { originalTotal, subtotal, promoDiscount, total, totalSavings };
  }

  function openCartDrawer(step = 'cart') {
    state.checkoutStep = step;
    renderCartDrawer();
    const drawer = document.getElementById('cart-drawer');
    if (!drawer.open) drawer.showModal();
  }

  function renderCartDrawer() {
    const content = document.getElementById('cart-drawer-content');
    const titleEl = document.getElementById('cart-drawer-title');

    if (state.cart.length === 0) {
      titleEl.textContent = 'Your Cart';
      content.innerHTML = `
        <div class="cart-items-scroll">
          <div class="empty-state">
            <h2>Your cart is empty</h2>
            <p>Explore local spas, dining, and experiences to start saving up to 70%.</p>
            <button type="button" class="btn-primary" id="cart-browse-btn">Browse Deals</button>
          </div>
        </div>
        <div></div>
      `;
      return;
    }

    const totals = calculateCartTotals();

    if (state.checkoutStep === 'checkout') {
      titleEl.textContent = 'Checkout';
      content.innerHTML = `
        <div class="cart-items-scroll">
          <button type="button" class="btn-outline-sm" id="back-to-cart-btn">&larr; Back to Cart</button>
          <form id="checkout-form" class="stacked-form">
            <div class="form-field">
              <label for="checkout-name">Recipient Full Name</label>
              <input type="text" id="checkout-name" autocomplete="name" value="${escapeHtml(state.user?.name || '')}" placeholder="Enter full name" required>
            </div>
            <div class="form-field">
              <label for="checkout-email">Voucher Delivery Email</label>
              <input type="email" id="checkout-email" autocomplete="email" value="${escapeHtml(state.user?.email || '')}" placeholder="you@domain.com" required>
            </div>
            <div class="form-field">
              <label for="checkout-card">Card Number</label>
              <input type="text" id="checkout-card" inputmode="numeric" autocomplete="cc-number" placeholder="1234 5678 9012 3456" minlength="12" required>
            </div>
            <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 10px;">
              <div class="form-field">
                <label for="checkout-exp">Expiration</label>
                <input type="text" id="checkout-exp" inputmode="numeric" autocomplete="cc-exp" placeholder="MM/YY" required>
              </div>
              <div class="form-field">
                <label for="checkout-cvc">Security Code</label>
                <input type="text" id="checkout-cvc" inputmode="numeric" autocomplete="cc-csc" placeholder="CVV" minlength="3" maxlength="4" required>
              </div>
            </div>
            <button type="submit" class="btn-primary-lg full-width">Complete Order (${formatMoney(totals.total)})</button>
          </form>
        </div>
        <div class="cart-summary-box">
          <div class="summary-lines">
            <div class="summary-line"><span>Items (${state.cart.reduce((s, i) => s + i.qty, 0)})</span><span>${formatMoney(totals.subtotal)}</span></div>
            ${totals.promoDiscount > 0 ? `<div class="summary-line is-savings"><span>Promo (${escapeHtml(state.promoCode)})</span><span>-${formatMoney(totals.promoDiscount)}</span></div>` : ''}
            <div class="summary-line is-total"><span>Total Due</span><span>${formatMoney(totals.total)}</span></div>
          </div>
        </div>
      `;
      return;
    }

    titleEl.textContent = `Your Cart (${state.cart.reduce((s, i) => s + i.qty, 0)})`;
    content.innerHTML = `
      <div class="cart-items-scroll">
        ${state.cart
          .map(
            (item, idx) => `
          <div class="cart-item-row">
            <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.merchant)}" width="72" height="56" data-fallback-cat="${escapeHtml(item.category)}">
            <div class="cart-item-meta">
              <div class="cart-item-title">${escapeHtml(item.merchant)}</div>
              <div class="cart-item-opt">${escapeHtml(item.optionLabel)}</div>
              <div class="cart-item-actions">
                <div class="qty-stepper">
                  <button type="button" data-cart-qty="${idx}" data-delta="-1" aria-label="Decrease quantity">&minus;</button>
                  <span>${item.qty}</span>
                  <button type="button" data-cart-qty="${idx}" data-delta="1" aria-label="Increase quantity">+</button>
                </div>
                <strong>${formatMoney(item.salePrice * item.qty)}</strong>
                <button type="button" class="cart-remove-btn" data-cart-remove="${idx}">Remove</button>
              </div>
            </div>
          </div>
        `
          )
          .join('')}
      </div>

      <div class="cart-summary-box">
        <form class="promo-apply-row" id="promo-form">
          <label for="promo-input" class="visually-hidden">Promo code</label>
          <input type="text" id="promo-input" value="${escapeHtml(state.promoCode)}" placeholder="Promo code (PULSE20 or SAVE10)">
          <button type="submit" class="btn-secondary-sm">Apply</button>
        </form>
        <div class="summary-lines">
          <div class="summary-line"><span>Subtotal</span><span>${formatMoney(totals.subtotal)}</span></div>
          ${
            totals.promoDiscount > 0
              ? `<div class="summary-line is-savings"><span>Promo (${escapeHtml(state.promoCode)})</span><span>-${formatMoney(totals.promoDiscount)}</span></div>`
              : ''
          }
          <div class="summary-line is-savings"><span>Total Deal Savings</span><span>-${formatMoney(totals.totalSavings)}</span></div>
          <div class="summary-line is-total"><span>Total</span><span>${formatMoney(totals.total)}</span></div>
        </div>
        <button type="button" class="btn-primary-lg full-width" id="proceed-checkout-btn">Proceed to Checkout</button>
      </div>
    `;
    attachFallbackImages(content);
  }

  function openVouchersModal() {
    const list = document.getElementById('vouchers-list');
    if (state.vouchers.length === 0) {
      list.innerHTML = `
        <div class="empty-state">
          <h2>No vouchers yet</h2>
          <p>Purchased deals appear here instantly with digital redemption codes.</p>
        </div>
      `;
    } else {
      list.innerHTML = state.vouchers
        .map(
          (v, idx) => `
        <div class="voucher-card">
          <div>
            <strong>${escapeHtml(v.merchant)}</strong>
            <div class="cart-item-opt">${escapeHtml(v.optionLabel)} &bull; Qty ${v.qty}</div>
            <div class="voucher-code-pill">${escapeHtml(v.code)}</div>
          </div>
          <button type="button" class="btn-outline-sm" data-toggle-redeem="${idx}">
            ${v.redeemed ? 'Redeemed ✓' : 'Mark Redeemed'}
          </button>
        </div>
      `
        )
        .join('');
    }
    const dialog = document.getElementById('vouchers-dialog');
    if (!dialog.open) dialog.showModal();
  }

  function setHeroSlide(index) {
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.hero-dot');
    const total = slides.length;
    state.heroIndex = ((index % total) + total) % total;

    slides.forEach((s, i) => {
      const active = i === state.heroIndex;
      s.hidden = !active;
      s.classList.toggle('is-active', active);
    });
    dots.forEach((d, i) => {
      d.classList.toggle('is-active', i === state.heroIndex);
    });
  }

  function startCountdown() {
    let secondsRemaining = 5 * 3600 + 42 * 60 + 18;
    const mainEl = document.getElementById('flash-countdown');

    const tick = () => {
      if (secondsRemaining <= 0) secondsRemaining = 6 * 3600;
      const hrs = String(Math.floor(secondsRemaining / 3600)).padStart(2, '0');
      const mins = String(Math.floor((secondsRemaining % 3600) / 60)).padStart(2, '0');
      const secs = String(secondsRemaining % 60).padStart(2, '0');
      if (mainEl) mainEl.textContent = `${hrs}:${mins}:${secs}`;
      secondsRemaining -= 1;
    };
    tick();
    setInterval(tick, 1000);
  }

  function updateSearchSuggestions(query) {
    const panel = document.getElementById('search-suggestions');
    const clearBtn = document.getElementById('clear-search-btn');
    clearBtn.hidden = query.trim().length === 0;

    const q = query.trim().toLowerCase();
    if (!q) {
      panel.hidden = true;
      panel.innerHTML = '';
      return;
    }

    const matches = DATA.deals
      .filter(
        (d) =>
          d.title.toLowerCase().includes(q) ||
          d.merchant.toLowerCase().includes(q) ||
          d.category.toLowerCase().includes(q)
      )
      .slice(0, 6);

    if (matches.length === 0) {
      panel.hidden = true;
      return;
    }

    panel.innerHTML = matches
      .map((d) => {
        const opt = getLeadOption(d);
        return `
        <button type="button" class="suggestion-item" data-open-deal="${escapeHtml(d.id)}">
          <div>
            <div class="suggestion-title">${escapeHtml(d.merchant)} &mdash; ${escapeHtml(d.title.slice(0, 52))}</div>
            <div class="suggestion-meta">${escapeHtml(d.category)} &bull; ${escapeHtml(d.neighborhood)}</div>
          </div>
          <span class="suggestion-price">${formatMoney(opt.salePrice)}</span>
        </button>
      `;
      })
      .join('');
    panel.hidden = false;
  }

  function resetAllFilters() {
    state.category = 'All';
    state.chip = 'all';
    state.collection = '';
    state.marketplace = '';
    state.search = '';
    state.sort = 'featured';
    document.getElementById('search-query').value = '';
    document.getElementById('clear-search-btn').hidden = true;
    document.getElementById('search-suggestions').hidden = true;
    closeDealPage(true);
    renderDealsView();
  }

  function syncRouteFromHash() {
    const hash = window.location.hash;
    if (hash.startsWith('#deal=')) {
      const id = decodeURIComponent(hash.slice(6));
      if (DATA.deals.some((d) => d.id === id)) {
        openDealPage(id, false);
        return;
      }
    }
    if (state.activeDealId) {
      closeDealPage(false);
    }
  }

  function bindEvents() {
    window.addEventListener('hashchange', syncRouteFromHash);

    document.addEventListener('click', (e) => {
      const catBtn = e.target.closest('[data-category]');
      if (catBtn) {
        state.category = catBtn.dataset.category;
        state.collection = '';
        hidePopover('categories-popover');
        closeDealPage(true);
        renderDealsView();
        return;
      }

      const detailCatBtn = e.target.closest('[data-detail-cat]');
      if (detailCatBtn) {
        state.category = detailCatBtn.dataset.detailCat;
        state.collection = '';
        closeDealPage(true);
        renderDealsView();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      if (e.target.closest('#detail-back-home') || e.target.closest('#detail-back-btn')) {
        closeDealPage(true);
        window.scrollTo({ top: 0, behavior: 'instant' });
        return;
      }

      const cityBtn = e.target.closest('[data-city]');
      if (cityBtn) {
        state.city = cityBtn.dataset.city;
        saveStorage(STORAGE_KEYS.city, state.city);
        renderCities();
        hidePopover('location-popover');
        if (state.activeDealId) {
          renderDealDetailPage();
        } else {
          renderDealsView();
        }
        showToast(`Location set to ${state.city}`);
        return;
      }

      const wishBtn = e.target.closest('[data-toggle-wish]');
      if (wishBtn) {
        e.stopPropagation();
        toggleWishlist(wishBtn.dataset.toggleWish);
        return;
      }

      const openDealBtn = e.target.closest('[data-open-deal]');
      if (openDealBtn) {
        document.getElementById('search-suggestions').hidden = true;
        openDealPage(openDealBtn.dataset.openDeal, true);
        return;
      }

      const quickAddBtn = e.target.closest('[data-quick-add]');
      if (quickAddBtn) {
        addToCart(quickAddBtn.dataset.quickAdd, 0, 1);
        return;
      }

      const chipBtn = e.target.closest('[data-chip]');
      if (chipBtn) {
        state.chip = chipBtn.dataset.chip;
        renderDealsView();
        return;
      }

      const colBtn = e.target.closest('[data-collection]');
      if (colBtn) {
        state.collection = colBtn.dataset.collection;
        state.marketplace = '';
        state.category = 'All';
        state.chip = 'all';
        renderDealsView();
        document.getElementById('filtered-section').scrollIntoView({ behavior: 'smooth' });
        return;
      }

      const mpBtn = e.target.closest('[data-marketplace], [data-marketplace-jump]');
      if (mpBtn) {
        state.marketplace = mpBtn.dataset.marketplace || mpBtn.dataset.marketplaceJump;
        state.category = 'All';
        state.collection = '';
        state.chip = 'all';
        renderDealsView();
        document.getElementById('filtered-section').scrollIntoView({ behavior: 'smooth' });
        return;
      }

      if (e.target.closest('#see-all-usa-btn')) {
        state.marketplace = 'USA';
        state.category = 'All';
        state.collection = '';
        state.chip = 'all';
        renderDealsView();
        document.getElementById('filtered-section').scrollIntoView({ behavior: 'smooth' });
        return;
      }

      const filterCatJump = e.target.closest('[data-filter-cat], [data-footer-cat]');
      if (filterCatJump) {
        state.category = filterCatJump.dataset.filterCat || filterCatJump.dataset.footerCat;
        state.collection = '';
        closeDealPage(true);
        renderDealsView();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const chipJump = e.target.closest('[data-chip-jump]');
      if (chipJump) {
        state.chip = chipJump.dataset.chipJump;
        renderDealsView();
        return;
      }

      const sortJump = e.target.closest('[data-sort-jump]');
      if (sortJump) {
        state.sort = sortJump.dataset.sortJump;
        renderDealsView();
        return;
      }

      const optCard = e.target.closest('[data-select-option]');
      if (optCard) {
        state.detailOptionIdx = Number(optCard.dataset.selectOption);
        renderDealDetailPage();
        return;
      }

      if (e.target.closest('#detail-qty-minus')) {
        state.detailQty = Math.max(1, state.detailQty - 1);
        renderDealDetailPage();
        return;
      }

      if (e.target.closest('#detail-qty-plus')) {
        state.detailQty = Math.min(10, state.detailQty + 1);
        renderDealDetailPage();
        return;
      }

      if (e.target.closest('#detail-add-cart')) {
        addToCart(state.activeDealId, state.detailOptionIdx, state.detailQty);
        return;
      }

      if (e.target.closest('#detail-buy-now')) {
        addToCart(state.activeDealId, state.detailOptionIdx, state.detailQty);
        openCartDrawer('checkout');
        return;
      }

      const cartQtyBtn = e.target.closest('[data-cart-qty]');
      if (cartQtyBtn) {
        const idx = Number(cartQtyBtn.dataset.cartQty);
        const delta = Number(cartQtyBtn.dataset.delta);
        if (state.cart[idx]) {
          state.cart[idx].qty += delta;
          if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
          saveStorage(STORAGE_KEYS.cart, state.cart);
          updateHeaderBadges();
          renderCartDrawer();
        }
        return;
      }

      const cartRemoveBtn = e.target.closest('[data-cart-remove]');
      if (cartRemoveBtn) {
        const idx = Number(cartRemoveBtn.dataset.cartRemove);
        state.cart.splice(idx, 1);
        saveStorage(STORAGE_KEYS.cart, state.cart);
        updateHeaderBadges();
        renderCartDrawer();
        return;
      }

      if (e.target.closest('#proceed-checkout-btn')) {
        state.checkoutStep = 'checkout';
        renderCartDrawer();
        return;
      }

      if (e.target.closest('#back-to-cart-btn')) {
        state.checkoutStep = 'cart';
        renderCartDrawer();
        return;
      }

      if (e.target.closest('#cart-browse-btn')) {
        document.getElementById('cart-drawer').close();
        return;
      }

      const redeemBtn = e.target.closest('[data-toggle-redeem]');
      if (redeemBtn) {
        const idx = Number(redeemBtn.dataset.toggleRedeem);
        if (state.vouchers[idx]) {
          state.vouchers[idx].redeemed = !state.vouchers[idx].redeemed;
          saveStorage(STORAGE_KEYS.vouchers, state.vouchers);
          openVouchersModal();
        }
        return;
      }

      if (!e.target.closest('.header-search-wrap')) {
        document.getElementById('search-suggestions').hidden = true;
      }
    });

    const searchInput = document.getElementById('search-query');
    searchInput.addEventListener('input', (e) => {
      updateSearchSuggestions(e.target.value);
    });

    document.getElementById('clear-search-btn').addEventListener('click', () => {
      searchInput.value = '';
      state.search = '';
      updateSearchSuggestions('');
      renderDealsView();
      searchInput.focus();
    });

    document.getElementById('search-form').addEventListener('submit', (e) => {
      e.preventDefault();
      state.search = searchInput.value;
      document.getElementById('search-suggestions').hidden = true;
      closeDealPage(true);
      renderDealsView();
    });

    document.getElementById('apply-custom-city').addEventListener('click', () => {
      const val = document.getElementById('custom-city-input').value.trim();
      if (!val) return;
      state.city = val;
      saveStorage(STORAGE_KEYS.city, val);
      renderCities();
      hidePopover('location-popover');
      if (state.activeDealId) {
        renderDealDetailPage();
      }
      showToast(`Location updated to ${val}`);
    });

    document.getElementById('sort-select').addEventListener('change', (e) => {
      state.sort = e.target.value;
      renderDealsView();
    });

    document.getElementById('brand-reset-link').addEventListener('click', (e) => {
      e.preventDefault();
      resetAllFilters();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    document.getElementById('wishlist-nav-btn').addEventListener('click', () => {
      closeDealPage(true);
      state.chip = state.chip === 'saved' ? 'all' : 'saved';
      renderDealsView();
    });

    document.getElementById('cart-open-btn').addEventListener('click', () => openCartDrawer('cart'));
    document.getElementById('open-vouchers-top').addEventListener('click', openVouchersModal);
    document.getElementById('footer-vouchers-btn').addEventListener('click', openVouchersModal);
    document.getElementById('footer-saved-btn').addEventListener('click', () => {
      closeDealPage(true);
      state.chip = 'saved';
      renderDealsView();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    document.getElementById('signin-open-btn').addEventListener('click', () => {
      if (state.user) {
        state.user = null;
        saveStorage(STORAGE_KEYS.user, null);
        updateHeaderBadges();
        showToast('Signed out of DealPulse');
      } else {
        document.getElementById('auth-dialog').showModal();
      }
    });

    const copyAndApplyPromo = () => {
      state.promoCode = 'PULSE20';
      saveStorage(STORAGE_KEYS.promo, 'PULSE20');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText('PULSE20').catch(() => {});
      }
      showToast('Code PULSE20 copied & applied to your cart!');
    };
    document.getElementById('copy-top-code').addEventListener('click', copyAndApplyPromo);
    document.getElementById('hero-apply-code-btn').addEventListener('click', copyAndApplyPromo);

    document.getElementById('hero-explore-btn').addEventListener('click', () => {
      document.getElementById('all-deals-section').scrollIntoView({ behavior: 'smooth' });
    });

    document.getElementById('hero-prev').addEventListener('click', () => setHeroSlide(state.heroIndex - 1));
    document.getElementById('hero-next').addEventListener('click', () => setHeroSlide(state.heroIndex + 1));
    document.querySelectorAll('[data-slide-target]').forEach((dot) => {
      dot.addEventListener('click', () => setHeroSlide(Number(dot.dataset.slideTarget)));
    });

    document.getElementById('load-more-btn').addEventListener('click', () => {
      state.visibleCount = Math.min(DATA.deals.length, state.visibleCount + 24);
      renderDealsView();
    });
    document.getElementById('reset-filters-btn').addEventListener('click', resetAllFilters);
    document.getElementById('empty-reset-btn').addEventListener('click', resetAllFilters);

    document.addEventListener('submit', (e) => {
      if (e.target.id === 'promo-form') {
        e.preventDefault();
        const code = document.getElementById('promo-input').value.trim().toUpperCase();
        if (!code) {
          state.promoCode = '';
          saveStorage(STORAGE_KEYS.promo, '');
          renderCartDrawer();
          return;
        }
        if (DATA.promoCodes[code]) {
          state.promoCode = code;
          saveStorage(STORAGE_KEYS.promo, code);
          showToast(`Promo ${code} applied!`);
          renderCartDrawer();
        } else {
          showToast('Invalid code. Try PULSE20 or SAVE10');
        }
      }

      if (e.target.id === 'checkout-form') {
        e.preventDefault();
        const newVouchers = state.cart.map((item) => ({
          merchant: item.merchant,
          optionLabel: item.optionLabel,
          qty: item.qty,
          code: `DP-${Math.floor(1000 + Math.random() * 9000)}-${Math.random().toString(36).slice(2, 4).toUpperCase()}`,
          redeemed: false
        }));
        state.vouchers = [...newVouchers, ...state.vouchers];
        state.cart = [];
        saveStorage(STORAGE_KEYS.vouchers, state.vouchers);
        saveStorage(STORAGE_KEYS.cart, state.cart);
        updateHeaderBadges();
        document.getElementById('cart-drawer').close();
        showToast(`Order confirmed! ${newVouchers.length} voucher(s) ready.`);
        openVouchersModal();
      }
    });

    document.getElementById('auth-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('auth-name').value.trim();
      const email = document.getElementById('auth-email').value.trim();
      state.user = { name, email };
      saveStorage(STORAGE_KEYS.user, state.user);
      updateHeaderBadges();
      document.getElementById('auth-dialog').close();
      showToast(`Welcome back, ${name}!`);
    });

    document.getElementById('merchant-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const biz = document.getElementById('biz-name').value.trim();
      document.getElementById('merchant-dialog').close();
      e.target.reset();
      showToast(`Thanks! Merchant info sent for ${biz}.`);
    });

    document.getElementById('newsletter-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('newsletter-email').value.trim();
      e.target.reset();
      showToast(`Subscribed ${email} to daily DealPulse drops!`);
    });
  }

  function init() {
    setupDialogEnhancements();
    renderCategories();
    renderCities();
    renderMarketplaces();
    updateHeaderBadges();
    renderDealsView();
    attachFallbackImages(document);
    bindEvents();
    startCountdown();
    syncRouteFromHash();

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setInterval(() => {
        setHeroSlide(state.heroIndex + 1);
      }, 6500);
    }
  }

  init();
})();
