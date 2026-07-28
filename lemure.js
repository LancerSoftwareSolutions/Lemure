const LEMURE_PRODUCTS = [
  {
    "slug": "beige-signature-pants",
    "name": "Beige Signature Pants",
    "category": "Pants",
    "price": 40,
    "image": "Lemure_Beige_P_1.jpeg",
    "accent": "Beige",
    "description": "Wide-leg beige pants with black panel lines, embroidered Lemure branding, and a relaxed streetwear fit."
  },
  {
    "slug": "brasil-set",
    "name": "Brasil Street Set",
    "category": "Set",
    "price": 45,
    "image": "Lemure_Black_H_Yellow_T_White_Sh_S2.jpeg",
    "accent": "White",
    "description": "Statement yellow jersey with white Lemure shorts and a black cap styling direction."
  },
  {
    "slug": "black-sunset-long-sleeve",
    "name": "Black Sunset Sweater",
    "category": "Sweater",
    "price": 40,
    "image": "Lemure_Black_J_1.jpeg",
    "accent": "Black",
    "description": "Black sweater with white sleeve graphics and a clean Lemure chest mark."
  },
  {
    "slug": "black-graffiti-jeans",
    "name": "Black Graffiti Jeans",
    "category": "Jeans",
    "price": 40,
    "image": "Lemure_Black_Jeans_1.jpeg",
    "accent": "Black",
    "description": "Dark denim jeans with a bold front Lemure graphic and belt styling."
  },
  {
    "slug": "blue-graffiti-jeans",
    "name": "Blue Graffiti Jeans",
    "category": "Jeans",
    "price": 40,
    "image": "Lemure_Blue_Jeans_1.jpeg",
    "accent": "Blue",
    "description": "Light blue denim with oversized Lemure artwork and an easy loose fit."
  },
  {
    "slug": "gray-sunset-long-sleeve",
    "name": "Gray Sunset Sweater",
    "category": "Sweater",
    "price": 40,
    "image": "Lemure_Gray_J_1.jpeg",
    "accent": "Gray",
    "description": "Charcoal gray sweater with white sleeve artwork and signature chest script."
  },
  {
    "slug": "miami-pink-set",
    "name": "Miami The Vibe Set",
    "category": "Set",
    "price": 45,
    "image": "Lemure_Miami_tv_Pink_1.jpeg",
    "accent": "Pink",
    "description": "Soft pink tee and shorts set with tonal Miami graphics and Lemure badge details."
  },
  {
    "slug": "olive-sunset-long-sleeve",
    "name": "Olive Sunset Sweater",
    "category": "Sweater",
    "price": 40,
    "image": "Lemure_Olive_J_1.jpeg",
    "accent": "Olive",
    "description": "Olive sweater with white flowing sleeve graphics and Lemure chest script."
  },
  {
    "slug": "black-om-set",
    "name": "Black Lemure Set",
    "category": "Set",
    "price": 45,
    "image": "Lemure_OM_Black.jpeg",
    "accent": "Black",
    "description": "All-black ribbed polo and pants set with subtle Lemure embroidery."
  },
  {
    "slug": "blue-om-set",
    "name": "Blue Lemure Set",
    "category": "Set",
    "price": 45,
    "image": "Lemure_OM_Blue.jpeg",
    "accent": "Navy",
    "description": "Navy ribbed polo and relaxed pants set with minimal Lemure branding."
  },
  {
    "slug": "white-om-set",
    "name": "White Lemure Set",
    "category": "Set",
    "price": 45,
    "image": "Lemure_OM_White.jpeg",
    "accent": "White",
    "description": "Clean white polo and pants set with quiet Lemure embroidery and tonal texture."
  },
  {
    "slug": "pink-black-raglan-back",
    "name": "Brasil Shirt Lemure",
    "category": "Top",
    "price": 35,
    "image": "Lemure_Pink_Black_Top_1.jpeg",
    "accent": "Pink",
    "description": "Pink sleeve and black body raglan top with oversized Lemure back number detail."
  },
  {
    "slug": "pink-sunset-long-sleeve",
    "name": "Pink Sunset Sweater",
    "category": "Sweater",
    "price": 40,
    "image": "Lemure_Pink_J_1.jpeg",
    "accent": "Pink",
    "description": "Pink sweater with white sleeve graphics and Lemure chest script."
  },
  {
    "slug": "pink-graffiti-jeans",
    "name": "Pink Graffiti Jeans",
    "category": "Jeans",
    "price": 40,
    "image": "Lemure_Pink_Jeans_1.jpeg",
    "accent": "Pink",
    "description": "Pink denim jeans with oversized Lemure artwork and black belt styling."
  },
  {
    "slug": "pink-signature-shorts",
    "name": "Pink Signature Shorts",
    "category": "Shorts",
    "price": 35,
    "image": "Lemure_Pink_Sh_1.jpeg",
    "accent": "Pink",
    "description": "Pink drawstring shorts with white Lemure script and soft casual construction."
  },
  {
    "slug": "cream-tee-camo-pants-set",
    "name": "Casual Lemure Set",
    "category": "Set",
    "price": 45,
    "image": "Lemure_TC_1.jpeg",
    "accent": "Beige",
    "description": "Cream tee paired with textured camo-style pants for a layered streetwear look."
  },
  {
    "slug": "white-sunset-long-sleeve",
    "name": "White Sunset Sweater",
    "category": "Sweater",
    "price": 40,
    "image": "Lemure_White_J_1.jpeg",
    "accent": "White",
    "description": "White sweater with black sleeve graphics and Lemure chest script."
  },
  {
    "slug": "white-graffiti-jeans",
    "name": "White Graffiti Jeans",
    "category": "Jeans",
    "price": 40,
    "image": "Lemure_White_Jeans_1.jpeg",
    "accent": "White",
    "description": "White denim jeans with gray Lemure front artwork and black belt contrast."
  },
  {
    "slug": "white-crest-tee",
    "name": "White Crest Tee Lemure",
    "category": "T-Shirt",
    "price": 35,
    "image": "Lemure_White_T_1.jpeg",
    "accent": "White",
    "description": "White tee with soft pink crest detail and clean everyday styling."
  },
  {
    "slug": "white-script-tee",
    "name": "White Script Tee",
    "category": "T-Shirt",
    "price": 35,
    "image": "Lemure_White_T_2.jpeg",
    "accent": "White",
    "description": "White tee with beige Lemure chest script on a minimal staple silhouette."
  },
  {
    "slug": "white-tee-pink-shorts-set",
    "name": "White Tee Pink Shorts Set",
    "category": "Set",
    "price": 45,
    "image": "Lemure_White_T_Pink_Sh_S1.jpeg",
    "accent": "Pink",
    "description": "White tee styled with pink Lemure shorts for a bright casual set."
  }
];

// Store's WhatsApp business number. Digits only, country code first, no +, no spaces/dashes.
const LEMURE_WHATSAPP_NUMBER = '96178718935';

// Flat shipping fee added once per order.
const SHIPPING_COST = 2;

function priceForProduct(product) {
  return typeof product.price === 'number' ? product.price : 0;
}

function formatPrice(amount) {
  return `$${amount.toFixed(2)}`;
}

const state = {
  wishlist: JSON.parse(localStorage.getItem('lemureWishlist') || '[]'),
  cart: JSON.parse(localStorage.getItem('lemureCart') || '[]')
};

// All pages now live in a single flat directory (no products/ subfolder),
// so paths are always relative to the current directory.
const productUrl = (slug) => `${slug}.html`;
const productImage = (image) => image;
const findProduct = (slug) => LEMURE_PRODUCTS.find((product) => product.slug === slug);

function saveStore() {
  localStorage.setItem('lemureWishlist', JSON.stringify(state.wishlist));
  localStorage.setItem('lemureCart', JSON.stringify(state.cart));
  updateCounts();
}

function updateCounts() {
  document.querySelectorAll('[data-count="wishlist"]').forEach((badge) => {
    badge.textContent = state.wishlist.length;
    badge.classList.toggle('is-visible', state.wishlist.length > 0);
  });
  document.querySelectorAll('[data-count="cart"]').forEach((badge) => {
    const count = state.cart.reduce((total, item) => total + item.qty, 0);
    badge.textContent = count;
    badge.classList.toggle('is-visible', count > 0);
  });
}

function ensureDrawer() {
  let drawer = document.querySelector('[data-drawer]');
  if (drawer) return drawer;

  document.body.insertAdjacentHTML('beforeend', `
    <div class="drawer-backdrop" data-drawer-backdrop></div>
    <aside class="drawer" data-drawer aria-hidden="true">
      <div class="drawer-head">
        <h2 data-drawer-title>Search</h2>
        <button class="drawer-close" type="button" aria-label="Close" data-drawer-close>&times;</button>
      </div>
      <div class="drawer-body" data-drawer-body></div>
    </aside>
  `);

  drawer = document.querySelector('[data-drawer]');
  document.querySelector('[data-drawer-close]').addEventListener('click', closeDrawer);
  document.querySelector('[data-drawer-backdrop]').addEventListener('click', closeDrawer);
  return drawer;
}

function openDrawer(title, content) {
  const drawer = ensureDrawer();
  document.querySelector('[data-drawer-title]').textContent = title;
  document.querySelector('[data-drawer-body]').innerHTML = content;
  document.querySelector('[data-drawer-backdrop]').classList.add('is-open');
  drawer.classList.add('is-open');
  drawer.setAttribute('aria-hidden', 'false');
}

function closeDrawer() {
  const drawer = document.querySelector('[data-drawer]');
  const backdrop = document.querySelector('[data-drawer-backdrop]');
  if (!drawer || !backdrop) return;
  drawer.classList.remove('is-open');
  backdrop.classList.remove('is-open');
  drawer.setAttribute('aria-hidden', 'true');
}

function itemMarkup(product, actionLabel = '', listType = '') {
  const action = actionLabel ? `<button type="button" data-remove-item="${product.slug}" data-remove-list="${listType}" data-remove-size="${product.size || ''}">${actionLabel}</button>` : '';
  const sizeLabel = product.size ? ` · Size ${product.size}` : '';
  const unitPrice = priceForProduct(product);
  const qty = product.qty || 1;
  const priceLabel = product.qty
    ? `${formatPrice(unitPrice)} x ${qty} = ${formatPrice(unitPrice * qty)}`
    : formatPrice(unitPrice);
  return `
    <a class="drawer-item" href="${productUrl(product.slug)}">
      <img src="${productImage(product.image)}" alt="${product.name}">
      <span><strong>${product.name}</strong><small>${product.category}${sizeLabel} / ${priceLabel}</small></span>
      ${action}
    </a>
  `;
}

function openSearch() {
  openDrawer('Search Lemure', `
    <input class="search-field" type="search" placeholder="Search products, colors, fits..." data-search-input autofocus>
    <div class="drawer-list" data-search-results></div>
  `);
  const input = document.querySelector('[data-search-input]');
  const results = document.querySelector('[data-search-results]');
  const render = () => {
    const query = input.value.trim().toLowerCase();
    const matches = LEMURE_PRODUCTS.filter((product) => {
      return [product.name, product.category, product.accent, product.description].join(' ').toLowerCase().includes(query);
    }).slice(0, 10);
    results.innerHTML = matches.length ? matches.map((product) => itemMarkup(product)).join('') : '<div class="drawer-empty">No matching Lemure pieces found.</div>';
  };
  input.addEventListener('input', render);
  render();
  input.focus();
}

function openWishlist() {
  const items = state.wishlist.map(findProduct).filter(Boolean);
  openDrawer('Wishlist', items.length ? `<div class="drawer-list">${items.map((product) => itemMarkup(product, 'Remove', 'wishlist')).join('')}</div>` : '<div class="drawer-empty">Your wishlist is empty.</div>');
}

function openCart() {
  const items = state.cart.map((item) => ({ ...findProduct(item.slug), qty: item.qty, size: item.size })).filter((item) => item.slug);

  if (!items.length) {
    openDrawer('Cart', '<div class="drawer-empty">Your cart is empty.</div>');
    return;
  }

  const listMarkup = `<div class="drawer-list">${items.map((product) => itemMarkup(product, 'Remove', 'cart')).join('')}</div>`;

  const subtotal = items.reduce((sum, product) => sum + priceForProduct(product) * product.qty, 0);
  const total = subtotal + SHIPPING_COST;

  const totalsMarkup = `
    <div class="order-totals">
      <div class="order-totals-row"><span>Subtotal</span><span>${formatPrice(subtotal)}</span></div>
      <div class="order-totals-row"><span>Shipping</span><span>${formatPrice(SHIPPING_COST)}</span></div>
      <div class="order-totals-row order-totals-total"><span>Total</span><span>${formatPrice(total)}</span></div>
    </div>
  `;

  const orderFormMarkup = `
    <div class="order-form" data-order-form>
      <p class="order-form-label">Send this order to us on WhatsApp and we'll confirm pricing and delivery.</p>
      <label class="order-field">
        <span>Name</span>
        <input type="text" data-order-name placeholder="Full name" autocomplete="name">
      </label>
      <label class="order-field">
        <span>Delivery address</span>
        <input type="text" data-order-address placeholder="Street, city, zip" autocomplete="street-address">
      </label>
      <p class="order-error" data-order-error></p>
      <button type="button" class="button order-whatsapp-btn" data-send-whatsapp>Send Order via WhatsApp</button>
    </div>
  `;

  const keepShopping = `<div class="button-row" style="margin-top:1rem"><a class="button primary" href="Lemure_Stock.html">Keep Shopping</a></div>`;

  openDrawer('Cart', listMarkup + totalsMarkup + orderFormMarkup + keepShopping);
}

function buildOrderMessage(name, address, items) {
  const subtotal = items.reduce((sum, item) => sum + priceForProduct(item) * item.qty, 0);
  const total = subtotal + SHIPPING_COST;
  const lines = [
    `New order from ${name}`,
    `Delivery address: ${address}`,
    '',
    'Items:',
    ...items.map((item) => `- ${item.name} (${item.category})${item.size ? ` - Size ${item.size}` : ''} x${item.qty} - ${formatPrice(priceForProduct(item))} each = ${formatPrice(priceForProduct(item) * item.qty)}`),
    '',
    `Subtotal: ${formatPrice(subtotal)}`,
    `Shipping: ${formatPrice(SHIPPING_COST)}`,
    `Total: ${formatPrice(total)}`
  ];
  return lines.join('\n');
}

function sendCartToWhatsApp() {
  const nameInput = document.querySelector('[data-order-name]');
  const addressInput = document.querySelector('[data-order-address]');
  const errorEl = document.querySelector('[data-order-error]');
  const name = nameInput ? nameInput.value.trim() : '';
  const address = addressInput ? addressInput.value.trim() : '';

  if (!name || !address) {
    if (errorEl) errorEl.textContent = 'Please add your name and address before sending.';
    return;
  }
  if (errorEl) errorEl.textContent = '';

  const items = state.cart.map((item) => ({ ...findProduct(item.slug), qty: item.qty, size: item.size })).filter((item) => item.slug);
  if (!items.length) return;

  const message = buildOrderMessage(name, address, items);
  const url = `https://wa.me/${LEMURE_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank', 'noopener');
}

function addWishlist(slug) {
  if (!state.wishlist.includes(slug)) state.wishlist.push(slug);
  saveStore();
  openWishlist();
}

function addCart(slug, size = null) {
  const existing = state.cart.find((item) => item.slug === slug && (item.size || null) === size);
  if (existing) existing.qty += 1;
  else state.cart.push({ slug, size, qty: 1 });
  saveStore();
  openCart();
}

function removeItem(slug, listType, size) {
  if (listType === 'cart') {
    state.cart = state.cart.filter((item) => !(item.slug === slug && (item.size || '') === (size || '')));
  } else if (listType === 'wishlist') {
    state.wishlist = state.wishlist.filter((item) => item !== slug);
  } else {
    // Fallback for any caller that doesn't specify a list (shouldn't normally happen).
    state.wishlist = state.wishlist.filter((item) => item !== slug);
    state.cart = state.cart.filter((item) => item.slug !== slug);
  }
  saveStore();
}

function categoryGroup(category) {
  if (category === 'Tops') return ['Top', 'T-Shirt'];
  if (category === 'Sweaters') return ['Sweater'];
  if (category === 'Sets') return ['Set'];
  if (category === 'Jeans') return ['Jeans'];
  if (category === 'Shorts') return ['Shorts'];
  return category === 'All' ? [] : [category.replace(/s$/, '')];
}

function setupStockFilters() {
  const grid = document.querySelector('[data-stock-grid]');
  if (!grid) return;
  const cards = Array.from(grid.querySelectorAll('[data-product-card]'));
  const empty = document.querySelector('[data-catalog-empty]');
  const filters = Array.from(document.querySelectorAll('[data-filter]'));
  const params = new URLSearchParams(window.location.search);
  const requested = params.get('category') || 'All';

  const apply = (label) => {
    const wanted = categoryGroup(label);
    let visible = 0;
    cards.forEach((card) => {
      const show = !wanted.length || wanted.includes(card.dataset.category);
      card.hidden = !show;
      if (show) visible += 1;
    });
    filters.forEach((filter) => filter.classList.toggle('is-active', filter.dataset.filter === label));
    if (empty) empty.classList.toggle('is-visible', visible === 0);
    const url = label === 'All' ? 'Lemure_Stock.html' : `Lemure_Stock.html?category=${encodeURIComponent(label)}`;
    window.history.replaceState(null, '', url);
  };

  filters.forEach((filter) => filter.addEventListener('click', () => apply(filter.dataset.filter)));
  apply(requested);
}

function setupSizeSelector() {
  const grid = document.querySelector('[data-size-grid]');
  if (!grid) return;
  const buttons = Array.from(grid.querySelectorAll('[data-size]'));
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      grid.dataset.selectedSize = btn.dataset.size;
      const error = document.querySelector('[data-size-error]');
      if (error) error.textContent = '';
    });
  });
}

document.addEventListener('click', (event) => {
  const action = event.target.closest('[data-action]');
  if (action) {
    const type = action.dataset.action;
    if (type === 'search') openSearch();
    if (type === 'wishlist') openWishlist();
    if (type === 'cart') openCart();
  }

  const remove = event.target.closest('[data-remove-item]');
  if (remove) {
    event.preventDefault();
    removeItem(remove.dataset.removeItem, remove.dataset.removeList, remove.dataset.removeSize);
    const title = document.querySelector('[data-drawer-title]')?.textContent || '';
    if (title === 'Cart') openCart();
    else openWishlist();
  }

  const wishlist = event.target.closest('[data-add-wishlist]');
  if (wishlist) addWishlist(wishlist.dataset.addWishlist);

  const cart = event.target.closest('[data-add-cart]');
  if (cart) {
    const sizeGrid = document.querySelector('[data-size-grid]');
    if (sizeGrid) {
      const selectedSize = sizeGrid.dataset.selectedSize;
      const sizeError = document.querySelector('[data-size-error]');
      if (!selectedSize) {
        if (sizeError) sizeError.textContent = 'Please select a size before adding to cart.';
        return;
      }
      addCart(cart.dataset.addCart, selectedSize);
    } else {
      addCart(cart.dataset.addCart);
    }
  }

  const sendWhatsapp = event.target.closest('[data-send-whatsapp]');
  if (sendWhatsapp) sendCartToWhatsApp();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeDrawer();
});

function applyProductPricing() {
  // Product grid cards (index.html, Lemure_Stock.html, and each product page's "More Lemure" section)
  document.querySelectorAll('[data-product-card]').forEach((card) => {
    const product = findProduct(card.dataset.slug);
    if (!product) return;
    const priceEl = card.querySelector('.price');
    if (priceEl) priceEl.textContent = formatPrice(priceForProduct(product));
  });

  // Individual product detail page price pill
  const slug = document.body.dataset.currentProduct;
  if (slug) {
    const product = findProduct(slug);
    const pricePill = document.querySelector('[data-price-pill]');
    if (product && pricePill) pricePill.textContent = formatPrice(priceForProduct(product));
  }
}

setupStockFilters();
setupSizeSelector();
applyProductPricing();
updateCounts();
