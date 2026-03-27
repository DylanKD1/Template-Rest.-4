/* ============================================
   AURÈLE — Premium Restaurant Frontend JS
   ============================================ */

(function () {
  'use strict';

  /* ---------- DOM References ---------- */
  const loader = document.getElementById('loader');
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('[data-nav]');
  const heroSection = document.getElementById('hero');
  const menuTabs = document.querySelectorAll('.menu-tab');
  const menuPanels = document.querySelectorAll('.menu-panel');
  const galleryItems = document.querySelectorAll('[data-lightbox]');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');
  const testimonialTrack = document.getElementById('testimonialTrack');
  const testimonialPrev = document.getElementById('testimonialPrev');
  const testimonialNext = document.getElementById('testimonialNext');
  const testimonialDotsContainer = document.getElementById('testimonialDots');
  const newsletterForm = document.getElementById('newsletterForm');
  const customCursor = document.getElementById('customCursor');
  const customCursorDot = document.getElementById('customCursorDot');
  const highlightStrip = document.getElementById('highlightStrip');

  /* ---------- State ---------- */
  let currentTestimonial = 0;
  let testimonialCount = 0;
  let cursorX = 0, cursorY = 0;
  let dotX = 0, dotY = 0;
  const originalTitle = document.title;

  /* ============================================
     LOADING SCREEN
     ============================================ */
  function initLoader() {
    window.addEventListener('load', function () {
      setTimeout(function () {
        document.body.classList.add('loaded');
        setTimeout(function () {
          if (loader) loader.style.display = 'none';
          initHeroReveal();
        }, 600);
      }, 2000);
    });
  }

  /* ============================================
     CUSTOM CURSOR (Desktop Only)
     ============================================ */
  function initCustomCursor() {
    if (!matchMedia('(pointer: fine) and (hover: hover)').matches) return;
    if (!customCursor || !customCursorDot) return;

    document.addEventListener('mousemove', function (e) {
      cursorX = e.clientX;
      cursorY = e.clientY;
    });

    function animateCursor() {
      dotX += (cursorX - dotX) * 0.15;
      dotY += (cursorY - dotY) * 0.15;

      customCursor.style.left = dotX + 'px';
      customCursor.style.top = dotY + 'px';
      customCursorDot.style.left = cursorX + 'px';
      customCursorDot.style.top = cursorY + 'px';

      requestAnimationFrame(animateCursor);
    }
    animateCursor();

    const hoverTargets = document.querySelectorAll('a, button, input, textarea, [data-lightbox], .menu-tab, .btn');
    hoverTargets.forEach(function (el) {
      el.addEventListener('mouseenter', function () {
        customCursor.classList.add('hovering');
      });
      el.addEventListener('mouseleave', function () {
        customCursor.classList.remove('hovering');
      });
    });
  }

  /* ============================================
     NAVBAR
     ============================================ */
  function initNavbar() {
    let lastScroll = 0;
    const stripHeight = highlightStrip ? highlightStrip.offsetHeight : 0;

    function onScroll() {
      const scrollY = window.scrollY;

      if (scrollY > 60) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }

      lastScroll = scrollY;
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Mobile Menu ---------- */
  function initMobileMenu() {
    if (!navToggle || !navMenu) return;

    navToggle.addEventListener('click', function () {
      navToggle.classList.toggle('open');
      navMenu.classList.toggle('open');
      document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
    });

    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        navToggle.classList.remove('open');
        navMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  /* ---------- Active Nav Link ---------- */
  function initActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(function (link) {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + id) {
              link.classList.add('active');
            }
          });
        }
      });
    }, {
      rootMargin: '-40% 0px -55% 0px',
      threshold: 0
    });

    sections.forEach(function (section) {
      observer.observe(section);
    });
  }

  /* ============================================
     SMOOTH SCROLLING
     ============================================ */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        const target = document.querySelector(targetId);
        if (!target) return;

        e.preventDefault();

        const navHeight = navbar ? navbar.offsetHeight : 0;
        const targetTop = target.getBoundingClientRect().top + window.scrollY - navHeight - 20;

        window.scrollTo({
          top: targetTop,
          behavior: 'smooth'
        });
      });
    });
  }

  /* ============================================
     HERO TEXT REVEAL ANIMATION
     ============================================ */
  function initHeroReveal() {
    const heroTitleLines = document.querySelectorAll('.hero__title-line');

    heroTitleLines.forEach(function (line, index) {
      const text = line.innerHTML;
      line.innerHTML = '<span class="word-inner">' + text + '</span>';

      const delay = parseInt(line.dataset.delay || 0) * 200 + 300;
      setTimeout(function () {
        line.classList.add('animated');
      }, delay);
    });

    if (heroSection) {
      setTimeout(function () {
        heroSection.classList.add('visible');
      }, 100);
    }

    const heroReveals = document.querySelectorAll('.hero__badge, .hero__subtitle, .hero__ctas');
    heroReveals.forEach(function (el, i) {
      setTimeout(function () {
        el.classList.add('visible');
      }, 1200 + i * 250);
    });
  }

  /* ============================================
     SCROLL REVEAL (IntersectionObserver)
     ============================================ */
  function initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal');

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -60px 0px'
    });

    revealElements.forEach(function (el) {
      if (!el.closest('.hero')) {
        observer.observe(el);
      }
    });
  }

  /* ============================================
     MENU TABS
     ============================================ */
  function initMenuTabs() {
    if (!menuTabs.length) return;

    menuTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        const targetTab = this.dataset.tab;

        menuTabs.forEach(function (t) { t.classList.remove('active'); });
        this.classList.add('active');

        menuPanels.forEach(function (panel) {
          panel.classList.remove('active');
          if (panel.id === 'tab-' + targetTab) {
            panel.classList.add('active');

            const items = panel.querySelectorAll('.reveal');
            items.forEach(function (item, i) {
              item.classList.remove('visible');
              setTimeout(function () {
                item.classList.add('visible');
              }, i * 80);
            });
          }
        });
      });
    });
  }

  /* ============================================
     GALLERY LIGHTBOX
     ============================================ */
  function initLightbox() {
    if (!lightbox || !lightboxImg) return;

    galleryItems.forEach(function (item) {
      item.addEventListener('click', function () {
        const img = this.querySelector('img');
        if (!img) return;
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
      });
    });

    function closeLightbox() {
      lightbox.classList.remove('active');
      document.body.style.overflow = '';
      setTimeout(function () {
        lightboxImg.src = '';
      }, 400);
    }

    if (lightboxClose) {
      lightboxClose.addEventListener('click', closeLightbox);
    }

    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && lightbox.classList.contains('active')) {
        closeLightbox();
      }
    });
  }

  /* ============================================
     TESTIMONIAL SLIDER
     ============================================ */
  function initTestimonialSlider() {
    if (!testimonialTrack) return;

    const cards = testimonialTrack.querySelectorAll('.testimonial-card');
    testimonialCount = cards.length;

    if (testimonialCount <= 1) return;

    // Build dots
    if (testimonialDotsContainer) {
      for (let i = 0; i < testimonialCount; i++) {
        const dot = document.createElement('button');
        dot.classList.add('testimonials__dot');
        dot.setAttribute('aria-label', 'Go to testimonial ' + (i + 1));
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', function () {
          goToTestimonial(i);
        });
        testimonialDotsContainer.appendChild(dot);
      }
    }

    function goToTestimonial(index) {
      if (index < 0) index = testimonialCount - 1;
      if (index >= testimonialCount) index = 0;
      currentTestimonial = index;
      testimonialTrack.style.transform = 'translateX(-' + (currentTestimonial * 100) + '%)';
      updateDots();
    }

    function updateDots() {
      if (!testimonialDotsContainer) return;
      const dots = testimonialDotsContainer.querySelectorAll('.testimonials__dot');
      dots.forEach(function (dot, i) {
        dot.classList.toggle('active', i === currentTestimonial);
      });
    }

    if (testimonialNext) {
      testimonialNext.addEventListener('click', function () {
        goToTestimonial(currentTestimonial + 1);
      });
    }

    if (testimonialPrev) {
      testimonialPrev.addEventListener('click', function () {
        goToTestimonial(currentTestimonial - 1);
      });
    }

    // Auto-advance every 6 seconds
    let autoSlide = setInterval(function () {
      goToTestimonial(currentTestimonial + 1);
    }, 6000);

    // Pause on hover
    const slider = document.getElementById('testimonialSlider');
    if (slider) {
      slider.addEventListener('mouseenter', function () {
        clearInterval(autoSlide);
      });
      slider.addEventListener('mouseleave', function () {
        autoSlide = setInterval(function () {
          goToTestimonial(currentTestimonial + 1);
        }, 6000);
      });
    }

    // Touch/swipe support
    let touchStartX = 0;
    let touchEndX = 0;

    testimonialTrack.addEventListener('touchstart', function (e) {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    testimonialTrack.addEventListener('touchend', function (e) {
      touchEndX = e.changedTouches[0].screenX;
      const diff = touchStartX - touchEndX;
      if (Math.abs(diff) > 50) {
        if (diff > 0) {
          goToTestimonial(currentTestimonial + 1);
        } else {
          goToTestimonial(currentTestimonial - 1);
        }
      }
    }, { passive: true });
  }

  /* ============================================
     PAGE VISIBILITY — TAB TITLE CHANGE
     ============================================ */
  function initPageVisibility() {
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        document.title = "We miss you — your table awaits \u{1F37D}\u{FE0F}";
      } else {
        document.title = originalTitle;
      }
    });
  }

  /* ============================================
     NEWSLETTER FORM (Frontend Only)
     ============================================ */
  function initNewsletterForm() {
    if (!newsletterForm) return;

    newsletterForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const btn = this.querySelector('.newsletter__btn');
      const originalText = btn.textContent;

      btn.textContent = 'Thank You!';
      btn.style.pointerEvents = 'none';
      btn.style.opacity = '0.7';

      this.reset();

      setTimeout(function () {
        btn.textContent = originalText;
        btn.style.pointerEvents = '';
        btn.style.opacity = '';
      }, 3000);
    });
  }

  /* ============================================
     PARALLAX HERO (Subtle)
     ============================================ */
  function initHeroParallax() {
    const heroBg = document.querySelector('.hero__bg-img');
    if (!heroBg) return;

    window.addEventListener('scroll', function () {
      const scrollY = window.scrollY;
      const heroHeight = heroSection ? heroSection.offsetHeight : 800;

      if (scrollY < heroHeight) {
        const offset = scrollY * 0.3;
        heroBg.style.transform = 'scale(1.05) translateY(' + offset + 'px)';
      }
    }, { passive: true });
  }

  /* ============================================
     INITIALIZE
     ============================================ */
  function init() {
    initLoader();
    initCustomCursor();
    initNavbar();
    initMobileMenu();
    initSmoothScroll();
    initActiveNavLink();
    initScrollReveal();
    initMenuTabs();
    initLightbox();
    initTestimonialSlider();
    initPageVisibility();
    initNewsletterForm();
    initHeroParallax();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();

/* ============================================
   TAKEAWAY BASKET MODULE
   ============================================ */
(function () {
  'use strict';

  /* ---------- State ---------- */
  const DISCOUNT_THRESHOLD = 4;
  const DISCOUNT_RATE      = 0.10;

  let basket = [];  // [{ id, name, price, qty }]

  /* ---------- DOM ---------- */
  const basketFloat         = document.getElementById('basketFloat');
  const basketPanel         = document.getElementById('basketPanel');
  const basketClose         = document.getElementById('basketClose');
  const basketTrigger       = document.getElementById('basketTrigger');
  const basketItemsEl       = document.getElementById('basketItems');
  const basketEmpty         = document.getElementById('basketEmpty');
  const basketFooter        = document.getElementById('basketFooter');
  const basketCount         = document.getElementById('basketCount');
  const basketSubtotal      = document.getElementById('basketSubtotal');
  const basketDiscountAmt   = document.getElementById('basketDiscountAmt');
  const basketTotal         = document.getElementById('basketTotal');
  const basketDiscountRow   = document.getElementById('basketDiscountRow');
  const basketDiscountBanner= document.getElementById('basketDiscountBanner');
  const basketItemsNeeded   = document.getElementById('basketItemsNeeded');
  const basketCheckoutBtn   = document.getElementById('basketCheckoutBtn');
  const formBasketSummary   = document.getElementById('formBasketSummary');
  const checkoutBtn         = document.getElementById('checkoutBtn');
  const takeawayForm        = document.getElementById('takeawayForm');

  /* ---------- Helpers ---------- */
  function totalQty() {
    return basket.reduce(function (sum, item) { return sum + item.qty; }, 0);
  }

  function subtotal() {
    return basket.reduce(function (sum, item) { return sum + item.price * item.qty; }, 0);
  }

  function fmt(n) {
    return '$' + n.toFixed(2);
  }

  /* ---------- Open / Close Basket ---------- */
  function openBasket() {
    if (!basketFloat) return;
    basketFloat.classList.add('open');
    basketFloat.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeBasket() {
    if (!basketFloat) return;
    basketFloat.classList.remove('open');
    basketFloat.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (basketTrigger) {
    basketTrigger.addEventListener('click', openBasket);
  }

  if (basketClose) {
    basketClose.addEventListener('click', closeBasket);
  }

  if (basketFloat) {
    basketFloat.addEventListener('click', function (e) {
      if (e.target === basketFloat) closeBasket();
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && basketFloat && basketFloat.classList.contains('open')) {
      closeBasket();
    }
  });

  /* ---------- Render Basket ---------- */
  function renderBasket() {
    if (!basketItemsEl) return;

    // Clear existing items (keep empty state el)
    const existingItems = basketItemsEl.querySelectorAll('.basket-item');
    existingItems.forEach(function (el) { el.remove(); });

    const qty   = totalQty();
    const sub   = subtotal();
    const hasDiscount = qty >= DISCOUNT_THRESHOLD;
    const discountAmt = hasDiscount ? sub * DISCOUNT_RATE : 0;
    const total = sub - discountAmt;

    // Toggle empty state
    if (basketEmpty) {
      basketEmpty.style.display = qty === 0 ? 'flex' : 'none';
    }

    // Render line items
    basket.forEach(function (item) {
      const el = document.createElement('div');
      el.className = 'basket-item';
      el.dataset.id = item.id;
      el.innerHTML =
        '<span class="basket-item__name">' + item.name + '</span>' +
        '<div class="basket-item__controls">' +
          '<button class="basket-item__qty-btn basket-item__minus" aria-label="Decrease quantity"><i class="ri-subtract-line"></i></button>' +
          '<span class="basket-item__qty">' + item.qty + '</span>' +
          '<button class="basket-item__qty-btn basket-item__plus" aria-label="Increase quantity"><i class="ri-add-line"></i></button>' +
        '</div>' +
        '<span class="basket-item__price">' + fmt(item.price * item.qty) + '</span>';
      basketItemsEl.appendChild(el);

      el.querySelector('.basket-item__plus').addEventListener('click', function () {
        changeQty(item.id, 1);
      });
      el.querySelector('.basket-item__minus').addEventListener('click', function () {
        changeQty(item.id, -1);
      });
    });

    // Totals
    if (basketSubtotal)  basketSubtotal.textContent  = fmt(sub);
    if (basketDiscountAmt) basketDiscountAmt.textContent = '-' + fmt(discountAmt);
    if (basketTotal)     basketTotal.textContent     = fmt(total);

    // Discount row visibility
    if (basketDiscountRow) {
      basketDiscountRow.classList.toggle('visible', hasDiscount);
    }

    // Discount banner
    if (basketDiscountBanner) {
      if (hasDiscount) {
        basketDiscountBanner.classList.add('active');
        basketDiscountBanner.querySelector('#basketDiscountText').innerHTML =
          '<i class="ri-coupon-line"></i> 10% discount applied — ' + qty + ' items';
      } else {
        basketDiscountBanner.classList.remove('active');
        const needed = DISCOUNT_THRESHOLD - qty;
        if (basketItemsNeeded) basketItemsNeeded.textContent = needed;
        basketDiscountBanner.querySelector('#basketDiscountText').innerHTML =
          'Add <strong>' + needed + '</strong> more item' + (needed !== 1 ? 's' : '') + ' for 10% off';
      }
    }

    // Trigger badge
    if (basketCount) {
      basketCount.textContent = qty;
      basketCount.classList.toggle('visible', qty > 0);
    }
    if (basketTrigger) {
      basketTrigger.classList.toggle('has-items', qty > 0);
    }

    // Sync form summary
    renderFormSummary(sub, discountAmt, total);

    // Enable checkout button only if basket has items
    if (checkoutBtn) {
      checkoutBtn.disabled = qty === 0;
    }
    if (basketCheckoutBtn) {
      basketCheckoutBtn.style.pointerEvents = qty === 0 ? 'none' : '';
      basketCheckoutBtn.style.opacity       = qty === 0 ? '0.4' : '';
    }
  }

  /* ---------- Form Summary Sync ---------- */
  function renderFormSummary(sub, discountAmt, total) {
    if (!formBasketSummary) return;
    const qty = totalQty();

    if (qty === 0) {
      formBasketSummary.innerHTML =
        '<span class="tform__basket-empty"><i class="ri-shopping-basket-line"></i> No items selected yet</span>';
      return;
    }

    let rows = '<div class="tform__summary-list">';
    basket.forEach(function (item) {
      rows +=
        '<div class="tform__summary-item">' +
          '<span>' + (item.qty > 1 ? item.qty + '× ' : '') + item.name + '</span>' +
          '<span>' + fmt(item.price * item.qty) + '</span>' +
        '</div>';
    });

    if (discountAmt > 0) {
      rows +=
        '<div class="tform__summary-item" style="color:var(--color-gold)">' +
          '<span>10% Discount (4+ items)</span>' +
          '<span>−' + fmt(discountAmt) + '</span>' +
        '</div>';
    }

    rows +=
      '<div class="tform__summary-total">' +
        '<span>Order Total</span>' +
        '<span>' + fmt(total) + '</span>' +
      '</div>';
    rows += '</div>';

    formBasketSummary.innerHTML = rows;
  }

  /* ---------- Add / Change Qty ---------- */
  function addItem(id, name, price) {
    const existing = basket.find(function (i) { return i.id === id; });
    if (existing) {
      existing.qty += 1;
    } else {
      basket.push({ id: id, name: name, price: price, qty: 1 });
    }
    syncCardState(id, true);
    renderBasket();
    openBasket();
  }

  function changeQty(id, delta) {
    const idx = basket.findIndex(function (i) { return i.id === id; });
    if (idx === -1) return;
    basket[idx].qty += delta;
    if (basket[idx].qty <= 0) {
      basket.splice(idx, 1);
      syncCardState(id, false);
    }
    renderBasket();
  }

  function syncCardState(id, inBasket) {
    const card = document.querySelector('.to-card[data-id="' + id + '"]');
    if (!card) return;
    card.classList.toggle('in-basket', inBasket);
    const btn = card.querySelector('.to-card__add');
    if (!btn) return;
    btn.innerHTML = inBasket
      ? '<i class="ri-check-line"></i>'
      : '<i class="ri-add-line"></i>';
  }

  /* ---------- Wire up Add buttons ---------- */
  document.querySelectorAll('.to-card').forEach(function (card) {
    const btn = card.querySelector('.to-card__add');
    if (!btn) return;
    btn.addEventListener('click', function () {
      const id    = parseInt(card.dataset.id);
      const name  = card.dataset.name;
      const price = parseFloat(card.dataset.price);
      addItem(id, name, price);
    });
  });

  /* ---------- Basket checkout button scrolls to form ---------- */
  if (basketCheckoutBtn) {
    basketCheckoutBtn.addEventListener('click', function (e) {
      e.preventDefault();
      closeBasket();
      setTimeout(function () {
        const form = document.getElementById('takeawayForm');
        if (form) {
          const offset = form.getBoundingClientRect().top + window.scrollY - 120;
          window.scrollTo({ top: offset, behavior: 'smooth' });
        }
      }, 380);
    });
  }

  /* ---------- Takeaway Form Submit ---------- */
  if (takeawayForm) {
    takeawayForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (totalQty() === 0) return;

      const btn = document.getElementById('checkoutBtn');
      btn.innerHTML = '<i class="ri-check-line"></i> Order Placed!';
      btn.disabled = true;

      showToast('<i class="ri-check-double-line"></i> Order received — we\'ll call to confirm within 5 minutes.');

      setTimeout(function () {
        basket = [];
        document.querySelectorAll('.to-card').forEach(function (card) {
          syncCardState(parseInt(card.dataset.id), false);
        });
        renderBasket();
        takeawayForm.reset();
        btn.innerHTML = '<i class="ri-lock-line"></i> Proceed to Checkout';
        btn.disabled = true;
      }, 3000);
    });
  }

  /* ---------- Toast ---------- */
  function showToast(html) {
    let toast = document.querySelector('.order-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'order-toast';
      document.body.appendChild(toast);
    }
    toast.innerHTML = html;
    toast.classList.add('show');
    setTimeout(function () { toast.classList.remove('show'); }, 4000);
  }

  /* ---------- Init render ---------- */
  renderBasket();

})();
