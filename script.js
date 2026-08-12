/* -------------------------------------------------------------
 * DIANCHI FINE JEWELRY - INTERACTIVE SCRIPT
 * Vanilla JS logic for all responsive components
 * ------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {

  // --- PRELOADER INTRO CONTROLLER ---
  (function () {
    const loader = document.getElementById('shopify-preloader');
    if (!loader) return;

    const DURATION = 4000;
    const STORAGE_KEY = 'shopify_preloader_seen';
    let alreadySeen = false;

    try {
      alreadySeen = sessionStorage.getItem(STORAGE_KEY) === '1';
    } catch (e) {
      alreadySeen = false;
    }

    if (alreadySeen) {
      if (loader.parentNode) loader.parentNode.removeChild(loader);
      return;
    }

    document.body.classList.add('preloader-active');

    try {
      sessionStorage.setItem(STORAGE_KEY, '1');
    } catch (e) {}

    function hideLoader() {
      loader.classList.add('is-hidden');
      document.body.classList.remove('preloader-active');
      setTimeout(function () {
        if (loader && loader.parentNode) loader.parentNode.removeChild(loader);
      }, 700);
    }

    setTimeout(hideLoader, DURATION);
  })();

  // --- 0. COLLECTIONS DATA ---
  const collections = {
    "dianchi-x-polki": [
      { name: "Polki Orbital", slug: "polki-orbital", image: "images/products/polki-orbital.jpg" },
      { name: "The Leaf of Light", slug: "leaf-of-light", image: "images/products/leaf-of-light.jpg" },
      { name: "Whispering Monstera", slug: "whispering-monstera", image: "images/products/whispering-monstera.jpg" },
      { name: "Moon Stone Halo Studs", slug: "moon-stone-halo-studs", image: "images/products/moon-stone-halo-studs.jpg" },
      { name: "Cosmic Crush Earrings", slug: "cosmic-crush-earrings", image: "images/products/cosmic-crush-earrings.jpg" },
      { name: "Sunspell Earrings", slug: "sunspell-earrings", image: "images/products/sunspell-earrings.jpg" }
    ],
    "dianchi-x-titanium": [
      { name: "Aether Flame", slug: "aether-flame", image: "images/products/aether-flame.jpg" },
      { name: "Blue Reverie", slug: "blue-reverie", image: "images/products/blue-reverie.jpg" },
      { name: "Sonic Flare Ring", slug: "sonic-flare-ring", image: "images/products/sonic-flare-ring.jpg" },
      { name: "Prism Oval Bracelet", slug: "prism-oval-bracelet", image: "images/products/prism-oval-bracelet.jpg" },
      { name: "Blush & Azure Pendant", slug: "blush-azure-pendant", image: "images/products/blush-azure-pendant.jpg" },
      { name: "Star Dust Bloom", slug: "star-dust-bloom", image: "images/products/star-dust-bloom.jpg" },
      { name: "Seaform Muse Drops", slug: "seaform-muse-drops", image: "images/products/seaform-muse-drops.jpg" },
      { name: "Blue Orchid Cocktail Ring", slug: "blue-orchid-cocktail-ring", image: "images/products/blue-orchid-cocktail-ring.jpg" }
    ]
  };

  // --- 1. HEADER SCROLL STATE ---
  const header = document.getElementById('site-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });


  // --- 2. MOBILE MENU DRAWER ---
  const menuToggleBtn = document.getElementById('menu-toggle-btn');
  const menuCloseBtn = document.getElementById('menu-close-btn');
  const mobileMenuDrawer = document.getElementById('mobile-menu-drawer');
  const mobileDrawerOverlay = document.getElementById('mobile-drawer-overlay');

  const openMobileMenu = () => {
    mobileMenuDrawer.classList.add('active');
    mobileDrawerOverlay.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
  };

  const closeMobileMenu = () => {
    mobileMenuDrawer.classList.remove('active');
    mobileDrawerOverlay.classList.remove('active');
    document.body.style.overflow = '';
  };

  if (menuToggleBtn) menuToggleBtn.addEventListener('click', openMobileMenu);
  if (menuCloseBtn) menuCloseBtn.addEventListener('click', closeMobileMenu);
  if (mobileDrawerOverlay) mobileDrawerOverlay.addEventListener('click', closeMobileMenu);

  // Mobile Accordion / Collapsible menus
  const collapsibleTriggers = document.querySelectorAll('.mobile-collapsible-trigger');
  collapsibleTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const parent = trigger.parentElement;
      parent.classList.toggle('active');
    });
  });


  // --- 3. HERO CAROUSEL ---
  const slides = document.querySelectorAll('.carousel-slide');
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');
  const dotsContainer = document.getElementById('carousel-dots');
  let currentSlide = 0;
  let autoplayInterval;

  const showSlide = (index) => {
    slides.forEach((slide, i) => {
      slide.classList.remove('active');
      if (dotsContainer && dotsContainer.children[i]) {
        dotsContainer.children[i].classList.remove('active');
      }
    });

    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    if (dotsContainer && dotsContainer.children[currentSlide]) {
      dotsContainer.children[currentSlide].classList.add('active');
    }
  };

  const nextSlide = () => showSlide(currentSlide + 1);
  const prevSlide = () => showSlide(currentSlide - 1);

  const startAutoplay = () => {
    stopAutoplay();
    autoplayInterval = setInterval(nextSlide, 6000); // Transitions every 6 seconds
  };

  const stopAutoplay = () => {
    if (autoplayInterval) clearInterval(autoplayInterval);
  };

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      nextSlide();
      startAutoplay(); // Reset timer
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      prevSlide();
      startAutoplay(); // Reset timer
    });
  }

  if (dotsContainer) {
    Array.from(dotsContainer.children).forEach((dot, index) => {
      dot.addEventListener('click', () => {
        showSlide(index);
        startAutoplay(); // Reset timer
      });
    });
  }

  // Initialize Hero autoplay
  if (slides.length > 0) {
    startAutoplay();
  }


  // --- 4. SEARCH MODAL ---
  const searchBtn = document.getElementById('search-btn');
  const searchCloseBtn = document.getElementById('search-close-btn');
  const searchModal = document.getElementById('search-modal');

  const openSearch = () => {
    searchModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    const input = searchModal.querySelector('input');
    if (input) setTimeout(() => input.focus(), 100);
  };

  const closeSearch = () => {
    searchModal.classList.remove('active');
    document.body.style.overflow = '';
  };

  if (searchBtn) searchBtn.addEventListener('click', openSearch);
  if (searchCloseBtn) searchCloseBtn.addEventListener('click', closeSearch);

  // Close search modal on Escape key press
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeSearch();
      closeMobileMenu();
      closeCart();
      closeRegionDropdown();
      closeContactPopover();
    }
  });


  // --- 5. REGION SELECTOR ---
  const regionTrigger = document.getElementById('region-selector-trigger');
  const regionDropdown = document.getElementById('region-dropdown');
  const currentRegionText = document.getElementById('current-region');

  const toggleRegionDropdown = (e) => {
    e.stopPropagation();
    regionDropdown.classList.toggle('active');
  };

  const closeRegionDropdown = () => {
    if (regionDropdown) regionDropdown.classList.remove('active');
  };

  if (regionTrigger) regionTrigger.addEventListener('click', toggleRegionDropdown);

  document.querySelectorAll('.region-option').forEach(option => {
    option.addEventListener('click', () => {
      const selected = option.getAttribute('data-region');
      if (currentRegionText) currentRegionText.textContent = selected;
      closeRegionDropdown();
    });
  });


  // --- 6. CART SYSTEM & SLIDE-OUT DRAWER ---
  const cartBtn = document.getElementById('cart-btn');
  const cartCloseBtn = document.getElementById('cart-close-btn');
  const continueBtn = document.getElementById('continue-shopping-btn');
  const cartDrawer = document.getElementById('cart-drawer');
  const cartOverlay = document.getElementById('cart-drawer-overlay');
  
  const cartEmptyState = document.getElementById('cart-empty-state');
  const cartItemsState = document.getElementById('cart-items-state');
  const cartItemsList = document.getElementById('cart-items-list');
  const cartSubtotalEl = document.getElementById('cart-subtotal');
  const cartBadge = document.getElementById('cart-badge');

  let cart = [];

  const openCart = () => {
    cartDrawer.classList.add('active');
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeCart = () => {
    cartDrawer.classList.remove('active');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
  };

  if (cartBtn) cartBtn.addEventListener('click', openCart);
  if (cartCloseBtn) cartCloseBtn.addEventListener('click', closeCart);
  if (continueBtn) continueBtn.addEventListener('click', closeCart);
  if (cartOverlay) cartOverlay.addEventListener('click', closeCart);

  // Cart logic functions
  const updateCartUI = () => {
    // 1. Update Badge
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartBadge) cartBadge.textContent = totalCount;

    // 2. Toggle empty vs populated state
    if (cart.length === 0) {
      cartEmptyState.classList.remove('hidden');
      cartItemsState.classList.add('hidden');
    } else {
      cartEmptyState.classList.add('hidden');
      cartItemsState.classList.remove('hidden');

      // Render items
      cartItemsList.innerHTML = '';
      let subtotal = 0;

      cart.forEach((item, index) => {
        subtotal += item.price * item.quantity;
        
        // Match a preview image based on item type
        let imgPath = item.image || 'images/hero1.png';

        const itemHtml = `
          <div class="cart-item">
            <img src="${imgPath}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-details">
              <div>
                <h4 class="cart-item-title">${item.name}</h4>
                <p class="cart-item-price">$${item.price.toLocaleString()} &times; ${item.quantity}</p>
              </div>
              <button class="cart-item-remove" data-index="${index}">Remove</button>
            </div>
          </div>
        `;
        cartItemsList.insertAdjacentHTML('beforeend', itemHtml);
      });

      // Update subtotal
      if (cartSubtotalEl) {
        cartSubtotalEl.textContent = `$${subtotal.toLocaleString()}`;
      }

      // Add remove listeners
      document.querySelectorAll('.cart-item-remove').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const idx = parseInt(e.target.getAttribute('data-index'), 10);
          removeFromCart(idx);
        });
      });
    }
  };

  const addToCart = (id, name, price) => {
    const existingIndex = cart.findIndex(item => item.id === id);
    let image = '';
    
    // Find the correct image from collections data
    for (const key in collections) {
      const found = collections[key].find(p => p.slug === id);
      if (found) {
        image = found.image;
        break;
      }
    }
    
    if (existingIndex > -1) {
      cart[existingIndex].quantity += 1;
    } else {
      cart.push({ id, name, price, image, quantity: 1 });
    }
    updateCartUI();
    openCart(); // Auto-open cart drawer for feedback
  };

  const removeFromCart = (index) => {
    cart.splice(index, 1);
    updateCartUI();
  };

  // Wire up all "Add To Cart" buttons
  document.body.addEventListener('click', (e) => {
    const trigger = e.target.closest('.add-specific-item');
    if (trigger) {
      e.preventDefault();
      const id = trigger.getAttribute('data-id');
      const name = trigger.getAttribute('data-name');
      const price = parseFloat(trigger.getAttribute('data-price'));
      addToCart(id, name, price);
    }
  });


  // --- 7. FLOATING CONTACT US WIDGET ---
  const contactWidgetBtn = document.getElementById('contact-widget-btn');
  const contactCloseBtn = document.getElementById('popover-close-btn');
  const contactPopover = document.getElementById('contact-popover');

  const toggleContactPopover = (e) => {
    e.stopPropagation();
    contactPopover.classList.toggle('active');
  };

  const closeContactPopover = () => {
    if (contactPopover) contactPopover.classList.remove('active');
  };

  if (contactWidgetBtn) contactWidgetBtn.addEventListener('click', toggleContactPopover);
  if (contactCloseBtn) contactCloseBtn.addEventListener('click', closeContactPopover);


  // --- 8. NEWSLETTER SIGNUP ---
  const newsletterForm = document.getElementById('newsletter-form');
  const newsletterStatus = document.getElementById('newsletter-status');

  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = document.getElementById('newsletter-email');
      
      // Simulate API call
      if (newsletterStatus) {
        newsletterStatus.textContent = 'Thank you. You have been subscribed.';
        setTimeout(() => {
          newsletterStatus.textContent = '';
        }, 5000);
      }
      
      if (emailInput) emailInput.value = '';
    });
  }


  // --- 9. DYNAMIC COLLECTION PAGES ---

  const productGrid = document.getElementById('product-grid');
  if (productGrid) {
    const collectionKey = productGrid.getAttribute('data-collection');
    const items = collections[collectionKey];
    if (items) {
      productGrid.innerHTML = items.map(product => {
        const price = collectionKey === 'dianchi-x-polki' ? 7800 : 12500;
        return `
          <div class="product-card">
            <div class="product-card-image-wrapper">
              <img src="${product.image}" alt="${product.name}" class="product-card-image">
              <button class="btn-luxury add-specific-item" data-id="${product.slug}" data-name="${product.name}" data-price="${price}">
                Add to Bag
              </button>
            </div>
            <div class="product-card-info">
              <h3 class="product-card-title">${product.name}</h3>
              <p class="product-card-price">$${price.toLocaleString()}</p>
            </div>
          </div>
        `;
      }).join('');
    }
  }


  // --- 10. GLOBAL CLICK HANDLER (Close dropdowns & popovers when clicking outside) ---
  document.addEventListener('click', (e) => {
    // Region selector click check
    if (regionDropdown && !regionDropdown.contains(e.target) && e.target !== regionTrigger && !regionTrigger.contains(e.target)) {
      closeRegionDropdown();
    }
    
    // Contact widget click check
    if (contactPopover && !contactPopover.contains(e.target) && e.target !== contactWidgetBtn && !contactWidgetBtn.contains(e.target)) {
      closeContactPopover();
    }
  });

});
