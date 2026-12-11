/* ==========================================================================
   FreshCart — app logic
   ========================================================================== */
(() => {
	'use strict';

	/* ---------------- Data ---------------- */
	const PRODUCTS = [
		{ id: 1,  name: 'Hass Avocado',           cat: 'Fruits',     emoji: '🥑', price: 2.49, unit: 'each',  desc: 'Ripe and creamy, hand-picked from certified groves.', rating: 4.8, reviews: 412, tag: 'fresh', c1: '#4ade80', c2: '#0ea5e9' },
		{ id: 2,  name: 'Sweet Strawberries',     cat: 'Fruits',     emoji: '🍓', price: 4.99, unit: '500g',  desc: 'Sun-ripened berries with a perfect balance of tart and sweet.', rating: 4.9, reviews: 806, tag: 'sale', c1: '#fb7185', c2: '#a21caf' },
		{ id: 3,  name: 'Wild Blueberries',       cat: 'Fruits',     emoji: '🫐', price: 5.49, unit: '250g',  desc: 'Antioxidant-rich and bursting with flavour.', rating: 4.7, reviews: 233, tag: null, c1: '#6366f1', c2: '#0ea5e9' },
		{ id: 4,  name: 'Organic Bananas',        cat: 'Fruits',     emoji: '🍌', price: 1.29, unit: '1kg',   desc: 'Naturally sweet, perfect for smoothies and lunchboxes.', rating: 4.6, reviews: 654, tag: null, c1: '#fbbf24', c2: '#f59e0b' },
		{ id: 5,  name: 'Navel Oranges',          cat: 'Fruits',     emoji: '🍊', price: 2.99, unit: '1kg',   desc: 'Juicy, seedless and packed with vitamin C.', rating: 4.8, reviews: 298, tag: 'fresh', c1: '#fb923c', c2: '#f43f5e' },
		{ id: 6,  name: 'Whole Milk',             cat: 'Dairy',      emoji: '🥛', price: 1.99, unit: '1L',    desc: 'Cold-pressed from grass-fed local herds.', rating: 4.7, reviews: 921, tag: null, c1: '#e0f2fe', c2: '#93c5fd' },
		{ id: 7,  name: 'Greek Yogurt',           cat: 'Dairy',      emoji: '🥣', price: 3.49, unit: '500g',  desc: 'Thick, protein-rich and made with live cultures.', rating: 4.9, reviews: 512, tag: 'sale', c1: '#f8fafc', c2: '#c4b5fd' },
		{ id: 8,  name: 'Aged Cheddar',           cat: 'Dairy',      emoji: '🧀', price: 5.99, unit: '250g',  desc: 'Twenty-four months matured for a rich, nutty finish.', rating: 4.8, reviews: 187, tag: null, c1: '#fbbf24', c2: '#d97706' },
		{ id: 9,  name: 'Salted Butter',          cat: 'Dairy',      emoji: '🧈', price: 2.79, unit: '200g',  desc: 'Slow-churned with sea salt for a light golden finish.', rating: 4.8, reviews: 431, tag: null, c1: '#fde68a', c2: '#f59e0b' },
		{ id: 10, name: 'Sourdough Loaf',         cat: 'Bakery',     emoji: '🥖', price: 3.99, unit: 'loaf',  desc: 'Slow-fermented for 24 hours with a crackly crust.', rating: 4.9, reviews: 674, tag: 'fresh', c1: '#d6a56f', c2: '#92400e' },
		{ id: 11, name: 'Butter Croissant',       cat: 'Bakery',     emoji: '🥐', price: 2.49, unit: 'each',  desc: 'Flaky, golden layers baked fresh every morning.', rating: 4.7, reviews: 389, tag: null, c1: '#fbbf24', c2: '#d97706' },
		{ id: 12, name: 'Vine Tomatoes',          cat: 'Vegetables', emoji: '🍅', price: 1.79, unit: '1kg',   desc: 'Ripened on the vine for an intense, sun-sweet flavour.', rating: 4.7, reviews: 344, tag: null, c1: '#ef4444', c2: '#b91c1c' },
		{ id: 13, name: 'Fresh Broccoli',         cat: 'Vegetables', emoji: '🥦', price: 2.29, unit: 'each',  desc: 'Crisp florets, tightly packed and nutrient dense.', rating: 4.6, reviews: 221, tag: null, c1: '#22c55e', c2: '#15803d' },
		{ id: 14, name: 'Sweet Carrots',          cat: 'Vegetables', emoji: '🥕', price: 1.49, unit: '1kg',   desc: 'Crunchy, naturally sweet and great for juicing.', rating: 4.7, reviews: 176, tag: 'fresh', c1: '#f97316', c2: '#ea580c' },
		{ id: 15, name: 'Bell Peppers',           cat: 'Vegetables', emoji: '🫑', price: 2.69, unit: '1kg',   desc: 'Thick-walled and glossy in three vivid colours.', rating: 4.5, reviews: 143, tag: null, c1: '#84cc16', c2: '#16a34a' },
		{ id: 16, name: 'Baby Spinach',           cat: 'Vegetables', emoji: '🥬', price: 2.99, unit: '200g',  desc: 'Tender young leaves, triple washed and ready to use.', rating: 4.8, reviews: 289, tag: null, c1: '#4ade80', c2: '#047857' },
		{ id: 17, name: 'Basmati Rice',           cat: 'Pantry',     emoji: '🍚', price: 8.99, unit: '5kg',   desc: 'Long-grain aromatic rice from the foothills of the Himalaya.', rating: 4.7, reviews: 512, tag: 'sale', c1: '#f8fafc', c2: '#cbd5e1' },
		{ id: 18, name: 'Extra Virgin Olive Oil', cat: 'Pantry',     emoji: '🫒', price: 9.99, unit: '750ml', desc: 'Cold-pressed single-estate oil with a peppery finish.', rating: 4.9, reviews: 402, tag: null, c1: '#84cc16', c2: '#3f6212' },
		{ id: 19, name: 'Raw Honey',              cat: 'Pantry',     emoji: '🍯', price: 6.49, unit: '500g',  desc: 'Unfiltered blossom honey from local apiaries.', rating: 4.9, reviews: 611, tag: 'fresh', c1: '#fbbf24', c2: '#d97706' },
		{ id: 20, name: 'Bronze-Cut Pasta',       cat: 'Pantry',     emoji: '🍝', price: 2.29, unit: '500g',  desc: 'Slow-dried bronze-die pasta with a rough, sauce-clinging surface.', rating: 4.6, reviews: 258, tag: null, c1: '#fbbf24', c2: '#ea580c' }
	];

	const CATEGORIES = [
		{ id: 'all',        name: 'Everything', emoji: '🛒', tint: 'rgba(168,85,247,.45)', count: PRODUCTS.length },
		{ id: 'Fruits',     name: 'Fruits',     emoji: '🍓', tint: 'rgba(244,63,94,.40)',  count: PRODUCTS.filter(p => p.cat === 'Fruits').length },
		{ id: 'Vegetables', name: 'Veg',        emoji: '🥦', tint: 'rgba(34,197,94,.38)',  count: PRODUCTS.filter(p => p.cat === 'Vegetables').length },
		{ id: 'Dairy',      name: 'Dairy',      emoji: '🥛', tint: 'rgba(96,165,250,.40)', count: PRODUCTS.filter(p => p.cat === 'Dairy').length },
		{ id: 'Bakery',     name: 'Bakery',     emoji: '🥖', tint: 'rgba(217,119,6,.42)',  count: PRODUCTS.filter(p => p.cat === 'Bakery').length },
		{ id: 'Pantry',     name: 'Pantry',     emoji: '🫙', tint: 'rgba(251,191,36,.36)', count: PRODUCTS.filter(p => p.cat === 'Pantry').length }
	];

	const FEATURES = [
		{ icon: '🛵', title: '60-minute delivery', text: 'Same-day slots across 40+ neighbourhoods with live courier tracking.' },
		{ icon: '🌿', title: 'Sourced with care',  text: 'Direct trade partnerships and seasonal produce from local growers.' },
		{ icon: '❄️', title: 'Cold-chain fresh',   text: 'Temperature-controlled delivery from shelf to your front door.' },
		{ icon: '🔒', title: 'Secure checkout',    text: 'Encrypted payments, no stored card details, easy refunds.' }
	];

	const FREE_DELIVERY = 35;
	const DELIVERY_FEE = 4.99;
	const MAX_QTY = 99;
	const STORAGE_CART = 'freshcart.cart.v1';
	const STORAGE_FAVS = 'freshcart.favs.v1';
	const STORAGE_META = 'freshcart.meta.v1';

	/* ---------------- Helpers (defined before state init!) ---------------- */
	const $ = (sel, root = document) => root.querySelector(sel);
	const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
	const money = n => `$${n.toFixed(2)}`;
	const byId = id => PRODUCTS.find(p => p.id === id);
	const starString = r => '★'.repeat(Math.round(r)) + '☆'.repeat(5 - Math.round(r));

	function loadCart() {
		try {
			const raw = localStorage.getItem(STORAGE_CART);
			const parsed = raw ? JSON.parse(raw) : {};
			if (!parsed || typeof parsed !== 'object') return [];
			return Object.entries(parsed)
				.map(([id, qty]) => ({ id: Number(id), qty: Math.floor(Number(qty)) }))
				.filter(item => byId(item.id) && Number.isFinite(item.qty) && item.qty > 0)
				.map(item => ({ id: item.id, qty: Math.min(item.qty, MAX_QTY) }));
		} catch {
			return [];
		}
	}

	function loadFavs() {
		try {
			const raw = localStorage.getItem(STORAGE_FAVS);
			const parsed = raw ? JSON.parse(raw) : [];
			return new Set(Array.isArray(parsed) ? parsed.map(Number).filter(id => byId(id)) : []);
		} catch {
			return new Set();
		}
	}

	function loadMeta() {
		try {
			const raw = localStorage.getItem(STORAGE_META);
			const parsed = raw ? JSON.parse(raw) : {};
			return {
				orderCount: Number.isInteger(parsed.orderCount) ? parsed.orderCount : 4820,
				clubDiscount: Boolean(parsed.clubDiscount)
			};
		} catch {
			return { orderCount: 4820, clubDiscount: false };
		}
	}

	/* ---------------- State ---------------- */
	const meta = loadMeta();
	const state = {
		category: 'all',
		query: '',
		sort: 'featured',
		cart: loadCart(),
		favourites: loadFavs(),
		orderCount: meta.orderCount,
		clubDiscount: meta.clubDiscount
	};

	let els = {};
	let scrimTimer = null;
	let modalTimer = null;
	let revealObserver = null;

	function cacheElements() {
		els = {
			productGrid: $('#productGrid'),
			categoryRow: $('#categoryRow'),
			filterRow: $('#filterRow'),
			sortSelect: $('#sortSelect'),
			emptyState: $('#emptyState'),
			navSearch: $('#navSearch'),
			heroSearch: $('#heroSearch'),
			heroSearchForm: $('#heroSearchForm'),
			featureGrid: $('#featureGrid'),
			cartBtn: $('#cartBtn'),
			cartCount: $('#cartCount'),
			cartDrawer: $('#cartDrawer'),
			scrim: $('#scrim'),
			closeCart: $('#closeCart'),
			cartItems: $('#cartItems'),
			cartEmpty: $('#cartEmpty'),
			cartFoot: $('#cartFoot'),
			subtotal: $('#subtotal'),
			discountRow: $('#discountRow'),
			discountAmount: $('#discountAmount'),
			deliveryFee: $('#deliveryFee'),
			grandTotal: $('#grandTotal'),
			checkoutTotal: $('#checkoutTotal'),
			deliveryFill: $('#deliveryFill'),
			deliveryMsg: $('#deliveryMsg'),
			checkoutBtn: $('#checkoutBtn'),
			clearCart: $('#clearCart'),
			checkoutModal: $('#checkoutModal'),
			checkoutForm: $('#checkoutForm'),
			closeCheckout: $('#closeCheckout'),
			orderSummary: $('#orderSummary'),
			successView: $('#successView'),
			successOrder: $('#successOrder'),
			successTotal: $('#successTotal'),
			successClose: $('#successClose'),
			toastStack: $('#toastStack'),
			navLinks: $('#navLinks'),
			menuToggle: $('#menuToggle'),
			resetFilters: $('#resetFilters'),
			offerJoin: $('#offerJoin')
		};
	}

	function saveCart() {
		try {
			const obj = Object.fromEntries(state.cart.map(i => [i.id, i.qty]));
			localStorage.setItem(STORAGE_CART, JSON.stringify(obj));
		} catch { /* storage unavailable */ }
	}

	function saveFavs() {
		try {
			localStorage.setItem(STORAGE_FAVS, JSON.stringify([...state.favourites]));
		} catch { /* storage unavailable */ }
	}

	function saveMeta() {
		try {
			localStorage.setItem(STORAGE_META, JSON.stringify({
				orderCount: state.orderCount,
				clubDiscount: state.clubDiscount
			}));
		} catch { /* storage unavailable */ }
	}

	function toast(message, icon = '✓') {
		if (!els.toastStack) return;
		while (els.toastStack.children.length >= 3) {
			els.toastStack.firstElementChild.remove();
		}
		const el = document.createElement('div');
		el.className = 'toast';

		const iconEl = document.createElement('span');
		iconEl.className = 'toast-icon';
		iconEl.textContent = icon;

		const textEl = document.createElement('span');
		textEl.textContent = message;

		el.append(iconEl, textEl);
		els.toastStack.appendChild(el);
		setTimeout(() => {
			el.classList.add('out');
			setTimeout(() => el.remove(), 350);
		}, 2400);
	}

	/* ---------------- Pricing ---------------- */
	function cartCount() {
		return state.cart.reduce((sum, i) => sum + i.qty, 0);
	}

	function cartTotals() {
		const subtotal = state.cart.reduce((sum, i) => sum + byId(i.id).price * i.qty, 0);
		const discount = state.clubDiscount ? subtotal * 0.25 : 0;
		const discountedSubtotal = subtotal - discount;
		const fee = discountedSubtotal === 0 || discountedSubtotal >= FREE_DELIVERY ? 0 : DELIVERY_FEE;
		const total = discountedSubtotal + fee;
		return { subtotal, discount, discountedSubtotal, fee, total };
	}

	/* ---------------- Rendering ---------------- */
	function renderCategories() {
		if (!els.categoryRow) return;
		els.categoryRow.innerHTML = CATEGORIES.map(c => `
			<button type="button" role="tab" aria-selected="${state.category === c.id}" class="cat-card${state.category === c.id ? ' active' : ''}" data-cat="${c.id}" style="--tint:${c.tint}">
				<span class="cat-emoji">${c.emoji}</span>
				<h3>${c.name}</h3>
				<p>${c.count} items</p>
			</button>
		`).join('');
	}

	function renderFilters() {
		if (!els.filterRow) return;
		const chips = [{ id: 'all', name: 'All' }, ...CATEGORIES.filter(c => c.id !== 'all').map(c => ({ id: c.id, name: c.name }))];
		els.filterRow.innerHTML = chips.map(c =>
			`<button type="button" role="tab" aria-selected="${state.category === c.id}" class="chip${state.category === c.id ? ' active' : ''}" data-filter="${c.id}">${c.name}</button>`
		).join('');
	}

	function renderFeatures() {
		if (!els.featureGrid) return;
		els.featureGrid.innerHTML = FEATURES.map(f => `
			<div class="feature reveal">
				<div class="feature-icon">${f.icon}</div>
				<h3>${f.title}</h3>
				<p>${f.text}</p>
			</div>
		`).join('');
	}

	function filteredProducts() {
		const q = state.query.trim().toLowerCase();
		const list = PRODUCTS.filter(p => {
			const inCat = state.category === 'all' || p.cat === state.category;
			const inQ = !q || p.name.toLowerCase().includes(q) || p.cat.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q);
			return inCat && inQ;
		});

		switch (state.sort) {
			case 'low': list.sort((a, b) => a.price - b.price); break;
			case 'high': list.sort((a, b) => b.price - a.price); break;
			case 'name': list.sort((a, b) => a.name.localeCompare(b.name)); break;
			case 'rating': list.sort((a, b) => b.rating - a.rating); break;
			default: break;
		}
		return list;
	}

	function renderProducts() {
		if (!els.productGrid) return;
		const list = filteredProducts();
		if (els.emptyState) els.emptyState.hidden = list.length > 0;
		els.productGrid.innerHTML = list.map(p => {
			const inCart = state.cart.find(c => c.id === p.id);
			const fav = state.favourites.has(p.id);
			return `
			<article class="product-card" style="--c1:${p.c1};--c2:${p.c2}">
				<div class="pc-media">
					${p.tag ? `<span class="pc-tag ${p.tag}">${p.tag === 'sale' ? 'Deal' : 'Fresh'}</span>` : ''}
					<button type="button" class="pc-fav${fav ? ' on' : ''}" data-fav="${p.id}" aria-label="Save ${p.name}" aria-pressed="${fav}">${fav ? '❤️' : '🤍'}</button>
					<span class="pc-emoji">${p.emoji}</span>
				</div>
				<div class="pc-body">
					<span class="pc-title">${p.name}</span>
					<span class="pc-desc">${p.desc}</span>
					<div class="pc-rating"><span class="stars">${starString(p.rating)}</span> ${p.rating} (${p.reviews})</div>
					<div class="pc-foot">
						<div class="pc-price">${money(p.price)}<span> / ${p.unit}</span></div>
						${inCart
							? `<div class="qty-pill"><button type="button" data-dec="${p.id}" aria-label="Decrease quantity">−</button><span>${inCart.qty}</span><button type="button" data-inc="${p.id}" aria-label="Increase quantity">+</button></div>`
							: `<button type="button" class="add-btn" data-add="${p.id}" aria-label="Add ${p.name} to cart">+</button>`}
					</div>
				</div>
			</article>`;
		}).join('');
	}

	function renderOfferButton() {
		if (!els.offerJoin) return;
		els.offerJoin.textContent = state.clubDiscount ? '25% off unlocked ✓' : 'Claim my box';
	}

	function renderCart() {
		const count = cartCount();
		const { subtotal, discount, discountedSubtotal, fee, total } = cartTotals();

		if (els.cartCount) {
			els.cartCount.textContent = count;
			els.cartCount.classList.toggle('show', count > 0);
		}
		if (els.cartEmpty) els.cartEmpty.hidden = state.cart.length > 0;
		if (els.cartFoot) els.cartFoot.hidden = state.cart.length === 0;

		if (els.cartItems) {
			els.cartItems.innerHTML = state.cart.map(item => {
				const p = byId(item.id);
				return `
				<div class="cart-item">
					<div class="ci-art" style="--c1:${p.c1};--c2:${p.c2}">${p.emoji}</div>
					<div class="ci-info">
						<h4>${p.name}</h4>
						<span>${money(p.price)} / ${p.unit}</span>
					</div>
					<div class="ci-side">
						<span class="ci-price">${money(p.price * item.qty)}</span>
						<div class="qty-pill">
							<button type="button" data-dec="${p.id}" aria-label="Decrease quantity">−</button>
							<span>${item.qty}</span>
							<button type="button" data-inc="${p.id}" aria-label="Increase quantity">+</button>
						</div>
						<button type="button" class="ci-remove" data-remove="${p.id}">Remove</button>
					</div>
				</div>`;
			}).join('');
		}

		if (els.subtotal) els.subtotal.textContent = money(subtotal);
		if (els.discountRow) els.discountRow.hidden = !(state.clubDiscount && discount > 0);
		if (els.discountAmount) els.discountAmount.textContent = `−${money(discount)}`;
		if (els.deliveryFee) els.deliveryFee.textContent = fee === 0 ? 'Free' : money(fee);
		if (els.grandTotal) els.grandTotal.textContent = money(total);
		if (els.checkoutTotal) els.checkoutTotal.textContent = money(total);

		const progress = Math.min((discountedSubtotal / FREE_DELIVERY) * 100, 100);
		if (els.deliveryFill) els.deliveryFill.style.width = `${progress}%`;
		if (els.deliveryMsg) {
			if (discountedSubtotal === 0) {
				els.deliveryMsg.innerHTML = `Spend <strong>${money(FREE_DELIVERY)}</strong> for free delivery`;
			} else if (discountedSubtotal >= FREE_DELIVERY) {
				els.deliveryMsg.innerHTML = '🎉 <strong>Free delivery unlocked!</strong>';
			} else {
				els.deliveryMsg.innerHTML = `Add <strong>${money(FREE_DELIVERY - discountedSubtotal)}</strong> more for free delivery`;
			}
		}

		saveCart();
		renderProducts();
	}

	function renderOrderSummary() {
		if (!els.orderSummary) return;
		const { discount, fee, total } = cartTotals();
		els.orderSummary.innerHTML = `
			${state.cart.map(i => {
				const p = byId(i.id);
				return `<div class="os-row"><span>${p.emoji} ${p.name} × ${i.qty}</span><span>${money(p.price * i.qty)}</span></div>`;
			}).join('')}
			${discount > 0 ? `<div class="os-row os-discount"><span>Club discount (25%)</span><span>−${money(discount)}</span></div>` : ''}
			<div class="os-row"><span>Delivery</span><span>${fee === 0 ? 'Free' : money(fee)}</span></div>
			<div class="os-row os-total"><span>Total due</span><span>${money(total)}</span></div>`;
	}

	/* ---------------- Cart actions ---------------- */
	function addToCart(id, silent = false) {
		const p = byId(id);
		if (!p) return;
		const line = state.cart.find(i => i.id === id);
		if (line) {
			line.qty = Math.min(line.qty + 1, MAX_QTY);
		} else {
			state.cart.push({ id, qty: 1 });
		}
		renderCart();
		if (els.cartCount) {
			els.cartCount.classList.remove('pop');
			void els.cartCount.offsetWidth;
			els.cartCount.classList.add('pop');
		}
		if (!silent) toast(`${p.name} added to basket`, '🛒');
	}

	function changeQty(id, delta) {
		const line = state.cart.find(i => i.id === id);
		if (!line) return;
		const next = line.qty + delta;
		if (next <= 0) {
			removeFromCart(id, true);
		} else {
			line.qty = Math.min(next, MAX_QTY);
			renderCart();
		}
	}

	function removeFromCart(id, silent = false) {
		const p = byId(id);
		state.cart = state.cart.filter(i => i.id !== id);
		renderCart();
		if (!silent && p) toast(`${p.name} removed`, '🗑️');
	}

	function clearCart() {
		if (!state.cart.length) return;
		state.cart = [];
		renderCart();
		toast('Basket cleared', '🧺');
	}

	/* ---------------- Drawer / modal ---------------- */
	function openCart() {
		if (!els.cartDrawer || !els.scrim) return;
		clearTimeout(scrimTimer);
		els.cartDrawer.classList.add('open');
		els.cartDrawer.setAttribute('aria-hidden', 'false');
		els.scrim.hidden = false;
		requestAnimationFrame(() => els.scrim.classList.add('show'));
		document.body.style.overflow = 'hidden';
	}

	function closeCart() {
		if (!els.cartDrawer || !els.scrim) return;
		els.cartDrawer.classList.remove('open');
		els.cartDrawer.setAttribute('aria-hidden', 'true');
		els.scrim.classList.remove('show');
		clearTimeout(scrimTimer);
		scrimTimer = setTimeout(() => { els.scrim.hidden = true; }, 350);
		if (!els.checkoutModal || els.checkoutModal.hidden) document.body.style.overflow = '';
	}

	function openCheckout() {
		if (!state.cart.length || !els.checkoutModal || !els.checkoutForm) return;
		clearTimeout(modalTimer);
		renderOrderSummary();
		els.checkoutForm.reset();
		$$('#checkoutForm input.invalid').forEach(i => i.classList.remove('invalid'));
		els.checkoutForm.hidden = false;
		if (els.successView) els.successView.hidden = true;
		els.checkoutModal.hidden = false;
		els.checkoutModal.setAttribute('aria-hidden', 'false');
		requestAnimationFrame(() => els.checkoutModal.classList.add('show'));
		document.body.style.overflow = 'hidden';
		els.checkoutForm.querySelector('input')?.focus();
	}

	function closeCheckout() {
		if (!els.checkoutModal) return;
		els.checkoutModal.classList.remove('show');
		els.checkoutModal.setAttribute('aria-hidden', 'true');
		clearTimeout(modalTimer);
		modalTimer = setTimeout(() => { els.checkoutModal.hidden = true; }, 300);
		if (!els.cartDrawer || !els.cartDrawer.classList.contains('open')) document.body.style.overflow = '';
	}

	function selectCategory(catId, scrollToProducts = false) {
		state.category = catId;
		renderCategories();
		renderFilters();
		renderProducts();
		if (scrollToProducts) {
			document.getElementById('products')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
		}
	}

	function closeMobileMenu() {
		els.navLinks?.classList.remove('open');
		els.menuToggle?.setAttribute('aria-expanded', 'false');
	}

	/* ---------------- Events ---------------- */
	function bindEvents() {
		els.categoryRow?.addEventListener('click', e => {
			const card = e.target.closest('[data-cat]');
			if (!card) return;
			selectCategory(card.dataset.cat, true);
		});

		els.filterRow?.addEventListener('click', e => {
			const chip = e.target.closest('[data-filter]');
			if (!chip) return;
			selectCategory(chip.dataset.filter, false);
		});

		els.resetFilters?.addEventListener('click', () => {
			state.category = 'all';
			state.query = '';
			if (els.navSearch) els.navSearch.value = '';
			if (els.heroSearch) els.heroSearch.value = '';
			renderCategories();
			renderFilters();
			renderProducts();
		});

		els.sortSelect?.addEventListener('change', () => {
			state.sort = els.sortSelect.value;
			renderProducts();
		});

		const onSearch = value => {
			state.query = value;
			renderProducts();
		};
		els.navSearch?.addEventListener('input', e => {
			onSearch(e.target.value);
			if (els.heroSearch) els.heroSearch.value = e.target.value;
		});
		els.heroSearch?.addEventListener('input', e => {
			onSearch(e.target.value);
			if (els.navSearch) els.navSearch.value = e.target.value;
		});
		els.heroSearchForm?.addEventListener('submit', e => {
			e.preventDefault();
			onSearch(els.heroSearch ? els.heroSearch.value : '');
			document.getElementById('products')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
		});

		els.productGrid?.addEventListener('click', e => {
			const add = e.target.closest('[data-add]');
			if (add) { addToCart(Number(add.dataset.add)); return; }
			const inc = e.target.closest('[data-inc]');
			if (inc) { changeQty(Number(inc.dataset.inc), 1); return; }
			const dec = e.target.closest('[data-dec]');
			if (dec) { changeQty(Number(dec.dataset.dec), -1); return; }
			const fav = e.target.closest('[data-fav]');
			if (fav) {
				const id = Number(fav.dataset.fav);
				if (state.favourites.has(id)) {
					state.favourites.delete(id);
					toast('Removed from saved items', '🤍');
				} else {
					state.favourites.add(id);
					toast('Saved to your favourites', '❤️');
				}
				saveFavs();
				renderProducts();
			}
		});

		els.cartItems?.addEventListener('click', e => {
			const inc = e.target.closest('[data-inc]');
			if (inc) { changeQty(Number(inc.dataset.inc), 1); return; }
			const dec = e.target.closest('[data-dec]');
			if (dec) { changeQty(Number(dec.dataset.dec), -1); return; }
			const rm = e.target.closest('[data-remove]');
			if (rm) removeFromCart(Number(rm.dataset.remove));
		});

		els.cartBtn?.addEventListener('click', openCart);
		els.closeCart?.addEventListener('click', closeCart);
		els.scrim?.addEventListener('click', closeCart);
		els.clearCart?.addEventListener('click', clearCart);
		els.checkoutBtn?.addEventListener('click', openCheckout);
		els.closeCheckout?.addEventListener('click', closeCheckout);
		els.checkoutModal?.addEventListener('click', e => {
			if (e.target === els.checkoutModal) closeCheckout();
		});

		els.checkoutForm?.addEventListener('input', e => {
			if (e.target.matches('input.invalid')) {
				e.target.classList.remove('invalid');
			}
		});

		els.checkoutForm?.addEventListener('submit', e => {
			e.preventDefault();
			if (!state.cart.length) return;

			const nameInput = els.checkoutForm.elements.name;
			const phoneInput = els.checkoutForm.elements.phone;
			const addrInput = els.checkoutForm.elements.address;

			const nameOk = nameInput.value.trim().length >= 2;
			const phoneOk = phoneInput.value.replace(/\D/g, '').length >= 7;
			const addrOk = addrInput.value.trim().length >= 5;

			nameInput.classList.toggle('invalid', !nameOk);
			phoneInput.classList.toggle('invalid', !phoneOk);
			addrInput.classList.toggle('invalid', !addrOk);

			if (!nameOk || !phoneOk || !addrOk) {
				toast('Please complete the highlighted fields accurately', '⚠️');
				return;
			}

			const { total } = cartTotals();
			state.orderCount += 1;
			saveMeta();

			if (els.successOrder) els.successOrder.textContent = `Order #FC-${String(state.orderCount).padStart(6, '0')}`;
			if (els.successTotal) els.successTotal.textContent = money(total);

			els.checkoutForm.hidden = true;
			if (els.successView) els.successView.hidden = false;
			state.cart = [];
			renderCart();
			toast('Order placed successfully', '🎉');
		});

		els.successClose?.addEventListener('click', () => {
			closeCheckout();
			closeCart();
			window.scrollTo({ top: 0, behavior: 'smooth' });
		});

		els.menuToggle?.addEventListener('click', e => {
			e.stopPropagation();
			const open = els.navLinks?.classList.toggle('open');
			els.menuToggle.setAttribute('aria-expanded', String(Boolean(open)));
		});
		els.navLinks?.addEventListener('click', e => {
			if (e.target.tagName === 'A') closeMobileMenu();
		});
		document.addEventListener('click', e => {
			if (els.navLinks?.classList.contains('open') && !e.target.closest('.nav')) {
				closeMobileMenu();
			}
		});

		$$('[data-scroll]').forEach(btn => {
			btn.addEventListener('click', () => {
				document.querySelector(btn.dataset.scroll)?.scrollIntoView({ behavior: 'smooth' });
			});
		});

		$$('[data-footer-cat]').forEach(link => {
			link.addEventListener('click', e => {
				e.preventDefault();
				selectCategory(link.dataset.footerCat, true);
			});
		});

		$$('[data-placeholder]').forEach(link => {
			link.addEventListener('click', e => {
				e.preventDefault();
				toast(`${link.dataset.placeholder} page coming soon`, 'ℹ️');
			});
		});

		els.offerJoin?.addEventListener('click', () => {
			if (!state.clubDiscount) {
				state.clubDiscount = true;
				saveMeta();
				renderOfferButton();
				renderCart();
				toast('Harvest box discount unlocked — 25% off applied!', '🎁');
			} else {
				toast('25% Harvest box discount is already active', '🎁');
			}
			selectCategory('Fruits', true);
		});

		document.addEventListener('keydown', e => {
			if (e.key === 'Escape') {
				if (els.checkoutModal && !els.checkoutModal.hidden) closeCheckout();
				else if (els.cartDrawer?.classList.contains('open')) closeCart();
				else if (els.navLinks?.classList.contains('open')) closeMobileMenu();
			}
		});

		if ('IntersectionObserver' in window) {
			const sections = ['home', 'categories', 'products', 'offers', 'contact'];
			const navObserver = new IntersectionObserver(entries => {
				entries.forEach(entry => {
					if (!entry.isIntersecting) return;
					$$('#navLinks a').forEach(a =>
						a.classList.toggle('active', a.getAttribute('href') === `#${entry.target.id}`));
				});
			}, { rootMargin: '-45% 0px -50% 0px' });
			sections.forEach(id => {
				const el = document.getElementById(id);
				if (el) navObserver.observe(el);
			});
		}
	}

	/* ---------------- Progressive reveal on scroll ---------------- */
	function observeReveals() {
		const reveals = $$('.reveal');
		if (!reveals.length) return;

		if (!('IntersectionObserver' in window)) {
			reveals.forEach(el => el.classList.add('visible'));
			return;
		}

		document.documentElement.classList.add('reveal-ready');

		if (!revealObserver) {
			revealObserver = new IntersectionObserver((entries, obs) => {
				entries.forEach(entry => {
					if (entry.isIntersecting) {
						entry.target.classList.add('visible');
						obs.unobserve(entry.target);
					}
				});
			}, { threshold: 0.01, rootMargin: '0px 0px 80px 0px' });
		}

		reveals.forEach(el => {
			const rect = el.getBoundingClientRect();
			if (rect.top < window.innerHeight + 60) {
				el.classList.add('visible');
			} else if (!el.classList.contains('visible')) {
				revealObserver.observe(el);
			}
		});
	}

	/* ---------------- Init ---------------- */
	function init() {
		cacheElements();
		renderCategories();
		renderFilters();
		renderFeatures();
		renderOfferButton();
		renderCart();
		bindEvents();
		observeReveals();
	}

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', init);
	} else {
		init();
	}
})();
