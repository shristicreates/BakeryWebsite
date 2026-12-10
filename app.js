/**
 * Baked by Shreesty — Interactive Patisserie Experience
 */

const MENU_ITEMS = [
  {
    id: 'velvet-fig-cake',
    name: 'Noir & Velvet Fig Entremets',
    category: 'cakes',
    badge: 'House Signature',
    price: 78,
    dietary: 'Serves 8–10 · Vegetarian',
    notes: '70% Valrhona chocolate sponge, salted espresso caramel, and black mission fig compote finished in mirror glaze.',
    image: 'https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?auto=format&fit=crop&w=1000&q=85',
  },
  {
    id: 'floral-tiered-cake',
    name: 'Saffron & Vanilla Bean Celebration Cake',
    category: 'cakes',
    badge: 'Atelier Reserve',
    price: 92,
    dietary: 'Serves 10–12 · Edible Gold Leaf',
    notes: 'Silk-whipped Swiss meringue buttercream over Madagascar vanilla chiffon and delicate Kashmiri saffron cream.',
    image: 'https://images.unsplash.com/photo-1595526417596-c0fdbf75287b?auto=format&fit=crop&w=1000&q=85',
  },
  {
    id: 'cultured-croissant',
    name: '72-Hour Cultured Butter Croissant Box',
    category: 'viennoiserie',
    badge: 'Baked at Dawn',
    price: 18,
    dietary: 'Box of 3 · Normandy Butter',
    notes: 'Shattering golden crust with airy honeycomb crumb laminated over three days with 84% cultured French butter.',
    image: 'https://images.unsplash.com/photo-1753826366896-170e04691b1c?auto=format&fit=crop&w=1000&q=85',
  },
  {
    id: 'pain-au-chocolat',
    name: 'Pain au Chocolat Grand Cru',
    category: 'viennoiserie',
    badge: 'Morning Favorite',
    price: 16,
    dietary: 'Box of 2 · Single-Origin Cacao',
    notes: 'Flaky pastry envelope folded around twin batons of dark roasted Peruvian couverture and dusted with cocoa nibs.',
    image: 'https://images.unsplash.com/photo-1738824921940-02639f908ff0?auto=format&fit=crop&w=1000&q=85',
  },
  {
    id: 'chocolate-berry-tart',
    name: 'Valrhona 70% & Wild Berry Tart',
    category: 'tarts',
    badge: 'Chef Selection',
    price: 26,
    dietary: 'Individual / Duo · Vegetarian',
    notes: 'Crisp almond pâte sucrée filled with silky dark chocolate ganache, fresh orchard berries, and edible blossom.',
    image: 'https://images.unsplash.com/photo-1793735559480-db19c5bec24c?auto=format&fit=crop&w=1000&q=85',
  },
  {
    id: 'salted-ganache-tart',
    name: 'Salted Praline & Espresso Tartlet',
    category: 'tarts',
    badge: 'Small Batch',
    price: 24,
    dietary: 'Contains Hazelnuts',
    notes: 'Roasted Piedmont hazelnut praline layered under bittersweet ganache and crowned with flaky Maldon sea salt.',
    image: 'https://images.unsplash.com/photo-1754044258717-5aa459dcd0c4?auto=format&fit=crop&w=1000&q=85',
  },
  {
    id: 'macaron-coffret-12',
    name: '12-Piece Silk Ribbon Macaron Coffret',
    category: 'macarons',
    badge: 'Gift Edition',
    price: 38,
    dietary: 'Gluten-Free · Almond Flour',
    notes: 'Damascus rose, Iranian pistachio, Earl Grey bergamot, salted caramel, raspberry lychee, and vanilla bean.',
    image: 'https://images.unsplash.com/photo-1558326567-98ae2405596b?auto=format&fit=crop&w=1000&q=85',
  },
  {
    id: 'macaron-grand-24',
    name: '24-Piece Grand Salon Macaron Assortment',
    category: 'macarons',
    badge: 'Celebration Box',
    price: 68,
    dietary: 'Gluten-Free · Embossed Gold Box',
    notes: 'Our signature keepsake box presenting twenty-four delicate shells with seasonal botanical ganache fillings.',
    image: 'https://images.unsplash.com/photo-1570476922354-81227cdbb76c?auto=format&fit=crop&w=1000&q=85',
  },
];

const STORAGE_KEY = 'baked_by_shreesty_box_v1';

const state = {
  category: 'all',
  cart: loadCart(),
};

function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart));
  } catch {
    // Ignore storage restriction errors in sandboxed views
  }
}

function formatPrice(amount) {
  return `$${amount.toFixed(2)}`;
}

/* ==========================================================================
   DOM References
   ========================================================================== */
const menuGrid = document.getElementById('menuGrid');
const filterButtons = document.querySelectorAll('.filter-btn');
const cartDrawer = document.getElementById('cartDrawer');
const cartBackdrop = document.getElementById('cartBackdrop');
const cartItemsContainer = document.getElementById('cartItemsContainer');
const cartCountEl = document.getElementById('cartCount');
const cartSubtotalEl = document.getElementById('cartSubtotal');
const cartFooterEl = document.getElementById('cartFooter');
const checkoutConfirmation = document.getElementById('checkoutConfirmation');
const giftNoteInput = document.getElementById('giftNote');
const tastingModalBackdrop = document.getElementById('tastingModalBackdrop');
const toastEl = document.getElementById('toastNotice');

let toastTimer = null;
function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove('is-visible');
  }, 2600);
}

/* ==========================================================================
   Render Menu
   ========================================================================== */
function renderMenu() {
  if (!menuGrid) return;
  const items =
    state.category === 'all'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === state.category);

  menuGrid.innerHTML = items
    .map(
      (item) => `
      <article class="pastry-card">
        <div class="pastry-img-wrap">
          <img
            src="${item.image}"
            alt="${item.name}"
            loading="lazy"
            onerror="this.onerror=null;this.src='assets/fallback-patisserie.svg';"
          />
          <span class="pastry-badge">${item.badge}</span>
        </div>
        <div class="pastry-body">
          <div class="pastry-top">
            <h3 class="pastry-name">${item.name}</h3>
            <span class="pastry-price">${formatPrice(item.price)}</span>
          </div>
          <p class="pastry-notes">${item.notes}</p>
          <div class="pastry-footer">
            <span class="pastry-dietary">${item.dietary}</span>
            <button type="button" class="btn-add" data-add-id="${item.id}">
              + Add to Box
            </button>
          </div>
        </div>
      </article>
    `
    )
    .join('');
}

/* ==========================================================================
   Cart / Pastry Box Logic
   ========================================================================== */
function addToCart(id) {
  const product = MENU_ITEMS.find((m) => m.id === id);
  if (!product) return;

  const existing = state.cart.find((entry) => entry.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ id: product.id, qty: 1 });
  }
  saveCart();
  renderCart();
  showToast(`Added "${product.name}" to your Pastry Box`);
}

function updateQty(id, delta) {
  const index = state.cart.findIndex((entry) => entry.id === id);
  if (index === -1) return;

  state.cart[index].qty += delta;
  if (state.cart[index].qty <= 0) {
    state.cart.splice(index, 1);
  }
  saveCart();
  renderCart();
}

function renderCart() {
  const totalCount = state.cart.reduce((sum, entry) => sum + entry.qty, 0);
  if (cartCountEl) {
    cartCountEl.textContent = String(totalCount);
  }

  if (!cartItemsContainer || !cartSubtotalEl || !cartFooterEl) return;

  if (state.cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="empty-cart">
        <p>Your Pastry Box is currently empty.</p>
        <p style="font-size: 0.86rem;">Select freshly laminated croissants, chocolate tarts, or a macaron coffret from our Signature Menu.</p>
      </div>
    `;
    cartSubtotalEl.textContent = '$0.00';
    cartFooterEl.style.opacity = '0.65';
    return;
  }

  cartFooterEl.style.opacity = '1';
  let subtotal = 0;

  cartItemsContainer.innerHTML = state.cart
    .map((entry) => {
      const item = MENU_ITEMS.find((m) => m.id === entry.id);
      if (!item) return '';
      subtotal += item.price * entry.qty;
      return `
        <div class="cart-item">
          <img
            src="${item.image}"
            alt="${item.name}"
            onerror="this.onerror=null;this.src='assets/fallback-patisserie.svg';"
          />
          <div>
            <h4>${item.name}</h4>
            <span class="cart-item-price">${formatPrice(item.price)} each</span>
          </div>
          <div class="qty-controls" aria-label="Quantity for ${item.name}">
            <button type="button" data-qty-id="${item.id}" data-delta="-1" aria-label="Decrease quantity">&minus;</button>
            <span>${entry.qty}</span>
            <button type="button" data-qty-id="${item.id}" data-delta="1" aria-label="Increase quantity">+</button>
          </div>
        </div>
      `;
    })
    .join('');

  cartSubtotalEl.textContent = formatPrice(subtotal);
}

function openCart() {
  if (!cartDrawer || !cartBackdrop) return;
  cartBackdrop.hidden = false;
  cartDrawer.classList.add('is-open');
  cartDrawer.setAttribute('aria-hidden', 'false');
  checkoutConfirmation.textContent = '';
}

function closeCart() {
  if (!cartDrawer || !cartBackdrop) return;
  cartDrawer.classList.remove('is-open');
  cartDrawer.setAttribute('aria-hidden', 'true');
  cartBackdrop.hidden = true;
}

/* ==========================================================================
   Modal Logic
   ========================================================================== */
function openTastingModal() {
  if (!tastingModalBackdrop) return;
  tastingModalBackdrop.hidden = false;
  const feedback = document.getElementById('tastingFeedback');
  if (feedback) feedback.textContent = '';
}

function closeTastingModal() {
  if (!tastingModalBackdrop) return;
  tastingModalBackdrop.hidden = true;
}

/* ==========================================================================
   Event Listeners & Initialization
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  // Dismiss entrance curtain smoothly
  const curtain = document.getElementById('pageCurtain');
  if (curtain) {
    setTimeout(() => curtain.classList.add('is-done'), 420);
  }

  // Footer year
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Initial renders
  renderMenu();
  renderCart();

  // Header scroll state
  const header = document.getElementById('siteHeader');
  window.addEventListener(
    'scroll',
    () => {
      if (!header) return;
      header.classList.toggle('scrolled', window.scrollY > 24);
    },
    { passive: true }
  );

  // Reveal animations
  const revealNodes = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealNodes.forEach((el) => observer.observe(el));
  } else {
    revealNodes.forEach((el) => el.classList.add('is-visible'));
  }

  // Category filtering
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      state.category = btn.dataset.category || 'all';
      renderMenu();
    });
  });

  // Delegate menu add-to-cart clicks
  if (menuGrid) {
    menuGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-add-id]');
      if (btn) {
        addToCart(btn.dataset.addId);
      }
    });
  }

  // Delegate cart quantity buttons
  if (cartItemsContainer) {
    cartItemsContainer.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-qty-id]');
      if (btn) {
        updateQty(btn.dataset.qtyId, Number(btn.dataset.delta));
      }
    });
  }

  // Cart drawer triggers
  document.getElementById('openCartBtn')?.addEventListener('click', openCart);
  document.getElementById('closeCartBtn')?.addEventListener('click', closeCart);
  cartBackdrop?.addEventListener('click', closeCart);

  // Checkout pre-order simulation
  document.getElementById('checkoutBtn')?.addEventListener('click', () => {
    if (state.cart.length === 0) {
      showToast('Please add at least one pastry to your box first.');
      return;
    }
    const orderRef = `BBS-${Math.floor(1000 + Math.random() * 9000)}`;
    const note = giftNoteInput?.value.trim();
    checkoutConfirmation.textContent = note
      ? `Pre-order ${orderRef} reserved with your calligraphy card note. Our salon will confirm pickup shortly.`
      : `Pre-order ${orderRef} reserved for salon pickup. Thank you for choosing Baked by Shreesty.`;

    state.cart = [];
    if (giftNoteInput) giftNoteInput.value = '';
    saveCart();
    renderCart();
  });

  // Modal triggers
  document.getElementById('openTastingBtn')?.addEventListener('click', openTastingModal);
  document.getElementById('heroBespokeBtn')?.addEventListener('click', openTastingModal);
  document.getElementById('bespokeCommissionBtn')?.addEventListener('click', openTastingModal);
  document.getElementById('mobileTastingBtn')?.addEventListener('click', () => {
    document.getElementById('mobileNav')?.setAttribute('hidden', '');
    openTastingModal();
  });
  document.getElementById('closeModalBtn')?.addEventListener('click', closeTastingModal);
  tastingModalBackdrop?.addEventListener('click', (e) => {
    if (e.target === tastingModalBackdrop) closeTastingModal();
  });

  // Escape key closes drawer/modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeCart();
      closeTastingModal();
    }
  });

  // Tasting form submit
  document.getElementById('tastingForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const clientName = document.getElementById('clientName')?.value.trim() || 'Guest';
    const occasion = document.getElementById('occasionType')?.value || 'Bespoke Celebration';
    const feedback = document.getElementById('tastingFeedback');
    if (feedback) {
      feedback.textContent = `Merci, ${clientName}. Your ${occasion} request has been received by Chef Shreesty’s concierge.`;
    }
    e.target.reset();
  });

  // Newsletter submit
  document.getElementById('newsletterForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const emailInput = document.getElementById('newsletterEmail');
    const feedback = document.getElementById('newsletterFeedback');
    if (feedback && emailInput) {
      feedback.textContent = `Welcome to the salon list (${emailInput.value}). Watch your inbox for our next seasonal release.`;
    }
    e.target.reset();
  });

  // Mobile navigation toggle
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');
  mobileMenuBtn?.addEventListener('click', () => {
    if (!mobileNav) return;
    const isHidden = mobileNav.hasAttribute('hidden');
    if (isHidden) {
      mobileNav.removeAttribute('hidden');
      mobileMenuBtn.setAttribute('aria-expanded', 'true');
    } else {
      mobileNav.setAttribute('hidden', '');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    }
  });

  document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      mobileNav?.setAttribute('hidden', '');
      mobileMenuBtn?.setAttribute('aria-expanded', 'false');
    });
  });
});
