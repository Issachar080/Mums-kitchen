// Menu data
const menuItems = [
    {
        id: 1,
        name: "Semo and Egusi",
        description: "Soft semolina served with rich egusi soup",
        price: 3500,
        image: "Semo and egusi.jpg",
        rating: 4.8,
        category: "mains"
    },
    {
        id: 2,
        name: "Fried Chicken",
        description: "Crispy fried chicken with secret spices",
        price: 4500,
        image: "Fried Chicken.jpg",
        rating: 4.9,
        category: "mains"
    },
    {
        id: 3,
        name: "Rice and Stew",
        description: "Fluffy white rice with delicious tomato stew",
        price: 3000,
        image: "Rice and stew.jpg",
        rating: 4.7,
        category: "mains"
    },
    {
        id: 4,
        name: "Jollof Rice and Beef",
        description: "Tasty jollof rice served with tender beef",
        price: 5000,
        image: "Jollof Rice and Beef.jpg",
        rating: 4.9,
        category: "mains"
    },
    {
        id: 5,
        name: "Fried Rice and Chicken",
        description: "Savory fried rice with crispy chicken",
        price: 5500,
        image: "fried rice and chicken.jpg",
        rating: 4.8,
        category: "mains"
    },
    {
        id: 6,
        name: "Spaghetti",
        description: "Classic spaghetti in tomato sauce",
        price: 3500,
        image: "Spaghetti.jpg",
        rating: 4.6,
        category: "mains"
    },
    {
        id: 7,
        name: "Fried Plantain",
        description: "Sweet and crispy fried plantains",
        price: 1500,
        image: "plantain.jpg",
        rating: 4.7,
        category: "sides"
    },
    {
        id: 8,
        name: "Suya",
        description: "Spicy grilled meat skewers with peanut sauce",
        price: 4000,
        image: "suya.jpg",
        rating: 4.8,
        category: "sides"
    },
    {
        id: 9,
        name: "Beans",
        description: "Tender cooked beans with spices",
        price: 2500,
        image: "beans.jpg",
        rating: 4.7,
        category: "sides"
    },
    {
        id: 10,
        name: "Oil Rice",
        description: "Delicious rice cooked with aromatic oil and spices",
        price: 3000,
        image: "oil rice.jpg",
        rating: 4.8,
        category: "mains"
    },
    {
        id: 11,
        name: "Apple Pie",
        description: "Warm apple pie with flaky crust and cinnamon",
        price: 3500,
        image: "apple pie.jpg",
        rating: 4.9,
        category: "desserts"
    },
    {
        id: 12,
        name: "Pounded Yam and Egusi",
        description: "Smooth pounded yam served with rich egusi soup containing tender goat meat (Antigravity's Favorite! 💖)",
        price: 6000,
        image: "pounded_yam_egusi.png",
        rating: 5.0,
        category: "mains"
    }
];

// Today's Special (3 dishes in a row)
const todaysSpecial = [
    {
        id: 1,
        name: "Semo and Egusi",
        description: "Soft semolina served with rich egusi soup",
        price: 3500,
        originalPrice: 4500,
        image: "Semo and egusi.jpg"
    },
    {
        id: 2,
        name: "Fried Chicken",
        description: "Crispy fried chicken with secret spices",
        price: 4500,
        originalPrice: 6000,
        image: "Fried Chicken.jpg"
    },
    {
        id: 3,
        name: "Rice and Stew",
        description: "Fluffy white rice with delicious tomato stew",
        price: 3000,
        originalPrice: 4000,
        image: "Rice and stew.jpg"
    }
];

// Popular Dishes
const popularDishes = [
    menuItems[11], // Pounded Yam and Egusi (Antigravity's Favorite!)
    menuItems[2], // Rice and Stew
    menuItems[3], // Jollof Rice and Beef
    menuItems[4], // Fried Rice and Chicken
    menuItems[5], // Spaghetti
    menuItems[6], // Fried Plantain
    menuItems[7], // Suya
    menuItems[8], // Beans
    menuItems[9], // Oil Rice
    menuItems[10] // Apple Pie
];

// Cart state
let cart = JSON.parse(sessionStorage.getItem('cart')) || [];

// Popular Dishes carousel state
let popularIndex = 0;
const popularCardsPerView = 4;

// Current dish in modal
let currentDish = null;

// DOM elements
const menuGrid = document.getElementById('menu-grid');
const cartCount = document.getElementById('cart-count');
const cartInfo = document.querySelector('.cart-info');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const navMenu = document.getElementById('nav-menu');
const reservationForm = document.getElementById('reservation-form');
const confirmation = document.getElementById('confirmation');
const modal = document.getElementById('dish-modal');
const modalImage = document.getElementById('modal-image');
const modalName = document.getElementById('modal-name');
const modalRating = document.getElementById('modal-rating');
const modalDescription = document.getElementById('modal-description');
const modalPrice = document.getElementById('modal-price');
const modalAddCart = document.getElementById('modal-add-cart');
const modalClose = document.querySelector('.modal-close');
const cartModal = document.getElementById('cart-modal');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalElement = document.getElementById('cart-total');
const clearCartBtn = document.getElementById('clear-cart');
const cartModalClose = document.querySelector('.cart-modal-close');

// Modal functions
function openModal(dish) {
    currentDish = dish;
    modalImage.src = dish.image;
    modalImage.alt = dish.name;
    modalName.textContent = dish.name;
    modalDescription.textContent = dish.description;
    modalPrice.textContent = `₦${dish.price.toLocaleString()}`;
    if (dish.rating) {
        modalRating.innerHTML = `${renderStars(dish.rating)} <span class="rating-value">${dish.rating}</span>`;
    } else {
        modalRating.innerHTML = '';
    }
    modal.classList.add('active');
}

function closeModal() {
    modal.classList.remove('active');
    currentDish = null;
}

// Cart modal functions
function openCartModal() {
    renderCart();
    cartModal.classList.add('active');
}

function closeCartModal() {
    cartModal.classList.remove('active');
}

// Render cart items and total
function renderCart() {
    if (!cartItemsContainer) return;
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="cart-empty">Your cart is empty!</div>';
        cartTotalElement.textContent = '₦0';
        return;
    }

    // Render cart items
    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item" data-id="${item.id}">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-quantity">Quantity: ${item.quantity}</div>
            </div>
            <div class="cart-item-price">₦${(item.price * item.quantity).toLocaleString()}</div>
            <button class="btn-remove-item" data-id="${item.id}">Remove</button>
        </div>
    `).join('');

    // Calculate and display total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotalElement.textContent = `₦${total.toLocaleString()}`;

    // Add event listeners to remove buttons
    document.querySelectorAll('.btn-remove-item').forEach(btn => {
        btn.addEventListener('click', removeFromCart);
    });
}

// Remove item from cart
function removeFromCart(e) {
    const itemId = parseInt(e.target.dataset.id);
    cart = cart.filter(item => item.id !== itemId);
    sessionStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    renderCart();
}

// Clear entire cart
function clearCart() {
    cart = [];
    sessionStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    renderCart();
}

// Render menu items
function renderMenu() {
    menuGrid.innerHTML = menuItems.map(item => `
        <div class="menu-card" data-id="${item.id}">
            <img src="${item.image}" alt="${item.name}">
            <div class="menu-card-content">
                <h3>${item.name}</h3>
                <p>${item.description}</p>
                <div class="menu-card-footer">
                    <span class="price">₦${item.price.toLocaleString()}</span>
                    <button class="btn-add" data-id="${item.id}">Add to Cart</button>
                </div>
            </div>
        </div>
    `).join('');

    // Add event listeners to menu cards and add-to-cart buttons
    document.querySelectorAll('.menu-card').forEach(card => {
        card.addEventListener('click', (e) => {
            if (!e.target.classList.contains('btn-add')) {
                const itemId = parseInt(card.dataset.id);
                const item = menuItems.find(i => i.id === itemId);
                openModal(item);
            }
        });
    });
    document.querySelectorAll('.btn-add').forEach(btn => {
        btn.addEventListener('click', addToCart);
    });
}

// Render Today's Special
function renderTodaysSpecial() {
    const specialWrapper = document.getElementById('special-wrapper');
    if (specialWrapper) {
        specialWrapper.innerHTML = todaysSpecial.map(item => `
            <div class="menu-card special-card" data-id="${item.id}">
                <span class="special-badge">Today's Special</span>
                <img src="${item.image}" alt="${item.name}">
                <div class="menu-card-content">
                    <h3>${item.name}</h3>
                    <p>${item.description}</p>
                    <div class="menu-card-footer">
                        <div class="special-prices">
                            <span class="original-price">₦${item.originalPrice.toLocaleString()}</span>
                            <span class="price special-price">₦${item.price.toLocaleString()}</span>
                        </div>
                        <button class="btn-add" data-id="${item.id}">Add to Cart</button>
                    </div>
                </div>
            </div>
        `).join('');
        
        // Add event listeners to special cards and add-to-cart buttons
        specialWrapper.querySelectorAll('.menu-card').forEach(card => {
            card.addEventListener('click', (e) => {
                if (!e.target.classList.contains('btn-add')) {
                    const itemId = parseInt(card.dataset.id);
                    const item = menuItems.find(i => i.id === itemId);
                    openModal(item);
                }
            });
        });
        specialWrapper.querySelectorAll('.btn-add').forEach(btn => {
            btn.addEventListener('click', addToCart);
        });
    }
}

// Helper function to render stars from rating
function renderStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= Math.floor(rating)) {
            stars += '<i class="fas fa-star"></i>';
        } else if (i - rating < 1 && i - rating > 0) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        } else {
            stars += '<i class="far fa-star"></i>';
        }
    }
    return stars;
}

// Render Popular Dishes
function renderPopularDishes() {
    const popularGrid = document.getElementById('popular-grid');
    if (popularGrid) {
        const start = popularIndex * popularCardsPerView;
        const end = start + popularCardsPerView;
        const visibleDishes = popularDishes.slice(start, end);

        popularGrid.innerHTML = visibleDishes.map(item => `
            <div class="menu-card popular-card" data-id="${item.id}">
                <img src="${item.image}" alt="${item.name}">
                <div class="menu-card-content">
                    <h3>${item.name}</h3>
                    <div class="menu-card-rating">
                        ${renderStars(item.rating)}
                        <span class="rating-value">${item.rating}</span>
                    </div>
                    <p>${item.description}</p>
                    <div class="menu-card-footer">
                        <span class="price">₦${item.price.toLocaleString()}</span>
                        <button class="btn-add" data-id="${item.id}">Add to Cart</button>
                    </div>
                </div>
            </div>
        `).join('');

        // Add event listeners to popular cards and add-to-cart buttons
        popularGrid.querySelectorAll('.menu-card').forEach(card => {
            card.addEventListener('click', (e) => {
                if (!e.target.classList.contains('btn-add')) {
                    const itemId = parseInt(card.dataset.id);
                    const item = menuItems.find(i => i.id === itemId);
                    openModal(item);
                }
            });
        });
        popularGrid.querySelectorAll('.btn-add').forEach(btn => {
            btn.addEventListener('click', addToCart);
        });

        // Update carousel buttons visibility
        updateCarouselButtons();
    }
}

// Update carousel prev/next button state
function updateCarouselButtons() {
    const prevBtn = document.getElementById('popular-prev');
    const nextBtn = document.getElementById('popular-next');
    
    if (prevBtn && nextBtn) {
        prevBtn.style.visibility = popularIndex === 0 ? 'hidden' : 'visible';
        const maxIndex = Math.ceil(popularDishes.length / popularCardsPerView) - 1;
        nextBtn.style.visibility = popularIndex >= maxIndex ? 'hidden' : 'visible';
    }
}

// Carousel navigation functions
function goToPrevPopular() {
    if (popularIndex > 0) {
        popularIndex--;
        renderPopularDishes();
    }
}

function goToNextPopular() {
    const maxIndex = Math.ceil(popularDishes.length / popularCardsPerView) - 1;
    if (popularIndex < maxIndex) {
        popularIndex++;
        renderPopularDishes();
    }
}

// Add to cart function
function addToCart(e) {
    const itemId = parseInt(e.target.dataset.id);
    const item = menuItems.find(i => i.id === itemId);
    
    // Check if item is already in cart
    const existingItem = cart.find(i => i.id === itemId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...item, quantity: 1 });
    }
    
    // Save to session storage
    sessionStorage.setItem('cart', JSON.stringify(cart));
    
    // Update cart count
    updateCartCount();
    
    // Show feedback
    e.target.textContent = 'Added!';
    setTimeout(() => {
        e.target.textContent = 'Add to Cart';
    }, 1000);
}

// Update cart count
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

// Mobile menu toggle
function toggleMobileMenu() {
    navMenu.classList.toggle('show');
}

// Handle reservation form submission
function handleFormSubmit(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(reservationForm);
    const name = formData.get('name');
    const email = formData.get('email');
    const phone = formData.get('phone');
    const guests = formData.get('guests');
    const date = formData.get('date');
    const time = formData.get('time');
    
    // Show confirmation
    confirmation.innerHTML = `
        <h3>Thank you, ${name}!</h3>
        <p>Your table for ${guests} guests has been reserved for ${date} at ${time}.</p>
        <p>We'll send a confirmation email to ${email} shortly.</p>
    `;
    confirmation.classList.add('show');
    
    // Reset form
    reservationForm.reset();
    
    // Hide confirmation after 5 seconds
    setTimeout(() => {
        confirmation.classList.remove('show');
    }, 5000);
}

// Contact Form Handler
function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    // Initialize EmailJS (user needs to set up account at emailjs.com!)
    // Replace these with your actual EmailJS credentials!
    emailjs.init('YOUR_PUBLIC_KEY'); // From EmailJS Account > API Keys

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Reset errors
        document.querySelectorAll('.error-message').forEach(el => el.style.display = 'none');
        document.getElementById('contact-confirmation').style.display = 'none';
        document.getElementById('contact-confirmation').style.backgroundColor = '#d4edda';
        document.getElementById('contact-confirmation').style.color = '#155724';

        // Get form values
        const name = document.getElementById('contact-name').value.trim();
        const email = document.getElementById('contact-email').value.trim();
        const message = document.getElementById('contact-message').value.trim();
        const sendBtn = document.getElementById('send-btn');

        // Validation
        let isValid = true;
        if (!name) {
            document.getElementById('name-error').style.display = 'block';
            isValid = false;
        }
        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            document.getElementById('email-error').style.display = 'block';
            isValid = false;
        }
        if (!message) {
            document.getElementById('message-error').style.display = 'block';
            isValid = false;
        }

        if (!isValid) return;

        // Disable button and show loading state
        sendBtn.disabled = true;
        sendBtn.textContent = 'Sending...';

        try {
            // Send via EmailJS (replace with your service ID and template ID!)
            await emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', {
                name,
                email,
                message
            });

            // Show success
            const confirmation = document.getElementById('contact-confirmation');
            confirmation.innerHTML = '<h3>Message sent successfully!</h3><p>We will get back to you soon.</p>';
            confirmation.style.display = 'block';

            // Clear form
            form.reset();
        } catch (error) {
            // Show error
            const confirmation = document.getElementById('contact-confirmation');
            confirmation.innerHTML = '<h3>Oops!</h3><p>Something went wrong, please try again later.</p>';
            confirmation.style.backgroundColor = '#f8d7da';
            confirmation.style.color = '#721c24';
            confirmation.style.display = 'block';
        } finally {
            // Re-enable button
            sendBtn.disabled = false;
            sendBtn.textContent = 'Send Message';
        }
    });
}

// Filter and search meals in menu.html
function initMenuFilter() {
    const searchInput = document.getElementById('search-input');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const menuGrid = document.getElementById('menu-grid');
    if (!menuGrid) return;

    let currentCategory = 'all';
    let searchQuery = '';

    function filterMenu() {
        const filtered = menuItems.filter(item => {
            const matchesSearch = item.name.toLowerCase().includes(searchQuery) || 
                                  item.description.toLowerCase().includes(searchQuery);
            const matchesCategory = currentCategory === 'all' || item.category === currentCategory;
            return matchesSearch && matchesCategory;
        });

        if (filtered.length === 0) {
            menuGrid.innerHTML = '<div class="cart-empty" style="grid-column: 1/-1; text-align: center; font-size: 1.2rem; padding: 3rem 0;">No meals found matching your criteria.</div>';
            return;
        }

        menuGrid.innerHTML = filtered.map(item => `
            <div class="menu-card" data-id="${item.id}">
                <img src="${item.image}" alt="${item.name}">
                <div class="menu-card-content">
                    <h3>${item.name}</h3>
                    <p>${item.description}</p>
                    <div class="menu-card-footer">
                        <span class="price">₦${item.price.toLocaleString()}</span>
                        <button class="btn-add" data-id="${item.id}">Add to Cart</button>
                    </div>
                </div>
            </div>
        `).join('');

        // Re-bind event listeners to new elements
        menuGrid.querySelectorAll('.menu-card').forEach(card => {
            card.addEventListener('click', (e) => {
                if (!e.target.classList.contains('btn-add')) {
                    const itemId = parseInt(card.dataset.id);
                    const item = menuItems.find(i => i.id === itemId);
                    openModal(item);
                }
            });
        });
        menuGrid.querySelectorAll('.btn-add').forEach(btn => {
            btn.addEventListener('click', addToCart);
        });
    }

    // Initial render
    filterMenu();

    // Listeners
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value.toLowerCase().trim();
            filterMenu();
        });
    }

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = btn.dataset.category;
            filterMenu();
        });
    });
}

// Dynamic Dark Mode Injector and Handler
function initDarkMode() {
    const headerContainer = document.querySelector('header .container');
    if (!headerContainer) return;
    
    // Check if toggle already exists
    let toggleBtn = document.getElementById('dark-mode-toggle');
    if (!toggleBtn) {
        toggleBtn = document.createElement('button');
        toggleBtn.id = 'dark-mode-toggle';
        toggleBtn.className = 'dark-mode-btn';
        toggleBtn.setAttribute('aria-label', 'Toggle Dark Mode');
        toggleBtn.innerHTML = '<i class="fas fa-moon"></i>';
        
        const cartInfo = headerContainer.querySelector('.cart-info');
        if (cartInfo) {
            headerContainer.insertBefore(toggleBtn, cartInfo);
        } else {
            headerContainer.appendChild(toggleBtn);
        }
    }
    
    // Check local storage
    const darkModeSetting = localStorage.getItem('darkMode');
    if (darkModeSetting === 'enabled') {
        document.body.classList.add('dark-mode');
        toggleBtn.innerHTML = '<i class="fas fa-sun"></i>';
    }
    
    toggleBtn.addEventListener('click', () => {
        const isDarkMode = document.body.classList.toggle('dark-mode');
        if (isDarkMode) {
            localStorage.setItem('darkMode', 'enabled');
            toggleBtn.innerHTML = '<i class="fas fa-sun"></i>';
        } else {
            localStorage.setItem('darkMode', 'disabled');
            toggleBtn.innerHTML = '<i class="fas fa-moon"></i>';
        }
    });
}

// Dynamic Back to Top Button Injector and Handler
function initBackToTop() {
    let btn = document.getElementById('back-to-top');
    if (!btn) {
        btn = document.createElement('button');
        btn.id = 'back-to-top';
        btn.className = 'back-to-top';
        btn.setAttribute('aria-label', 'Back to Top');
        btn.innerHTML = '<i class="fas fa-chevron-up"></i>';
        document.body.appendChild(btn);
    }
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            btn.classList.add('visible');
        } else {
            btn.classList.remove('visible');
        }
    });
    
    btn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Check which page we're on by checking elements
    initDarkMode();
    initBackToTop();

    if (document.getElementById('menu-grid')) {
        initMenuFilter();
    }
    if (document.getElementById('special-wrapper')) {
        renderTodaysSpecial();
    }
    if (document.getElementById('popular-grid')) {
        renderPopularDishes();
    }
    updateCartCount();
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    }
    if (reservationForm) {
        reservationForm.addEventListener('submit', handleFormSubmit);
    }

    // Add carousel button listeners
    const prevBtn = document.getElementById('popular-prev');
    const nextBtn = document.getElementById('popular-next');
    if (prevBtn) {
        prevBtn.addEventListener('click', goToPrevPopular);
    }
    if (nextBtn) {
        nextBtn.addEventListener('click', goToNextPopular);
    }

    // Initialize contact form if present
    initContactForm();

    // Initialize dish modal event listeners if modal exists
    if (modal) {
        // Close button
        modalClose.addEventListener('click', closeModal);

        // Overlay click
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });

        // Modal add-to-cart button
        modalAddCart.addEventListener('click', () => {
            if (currentDish) {
                // Check if item is already in cart
                const existingItem = cart.find(i => i.id === currentDish.id);
                if (existingItem) {
                    existingItem.quantity += 1;
                } else {
                    cart.push({ ...currentDish, quantity: 1 });
                }
                // Save to session storage
                sessionStorage.setItem('cart', JSON.stringify(cart));
                // Update cart count
                updateCartCount();
                // Show feedback
                modalAddCart.textContent = 'Added!';
                setTimeout(() => {
                    modalAddCart.textContent = 'Add to Cart';
                    closeModal();
                }, 1000);
            }
        });
    }

    // Initialize cart modal if exists
    if (cartModal && cartInfo) {
        // Click cart info to open modal
        cartInfo.addEventListener('click', openCartModal);

        // Cart close button
        cartModalClose.addEventListener('click', closeCartModal);

        // Cart overlay click to close
        cartModal.addEventListener('click', (e) => {
            if (e.target === cartModal) {
                closeCartModal();
            }
        });

        // Clear cart button
        clearCartBtn.addEventListener('click', clearCart);
    }

    // Initialize QR Code dynamic URL configuration
    initQrCode();

    // Redirect to checkout
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                alert('Your cart is empty!');
                return;
            }
            window.location.href = 'checkout.html';
        });
    }

    // Initialize checkout logic if on checkout page
    if (document.getElementById('checkout-form')) {
        initCheckout();
    }
});

// Initialize QR Code dynamic URLs based on current hosting origin
function initQrCode() {
    const qrCodeElements = document.querySelectorAll('.qr-code');
    if (qrCodeElements.length > 0) {
        let currentOrigin = window.location.origin;
        let targetUrl = 'https://momskitchen.com/menu.html';
        
        // If not file protocol and origin exists, dynamically build path to menu.html
        if (currentOrigin && currentOrigin !== 'null' && !currentOrigin.startsWith('file')) {
            // If running on localhost or loopback, replace it with the PC's local Wi-Fi IP address
            // so that mobile devices on the same Wi-Fi can resolve the connection.
            if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
                currentOrigin = currentOrigin.replace(window.location.hostname, '192.168.1.38');
            }
            
            const pathname = window.location.pathname;
            const lastSlashIndex = pathname.lastIndexOf('/');
            const directory = lastSlashIndex !== -1 ? pathname.substring(0, lastSlashIndex) : '';
            targetUrl = `${currentOrigin}${directory}/menu.html`;
        } else {
            // Fallback for file:// protocol: point to the PC's local IP and the default Live Server port (5500)
            targetUrl = 'http://192.168.1.38:5500/menu.html';
        }
        
        const encodedUrl = encodeURIComponent(targetUrl);
        qrCodeElements.forEach(img => {
            img.src = `https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=${encodedUrl}&color=ffa500&bgcolor=222222`;
        });
    }
}

// --- Checkout Page Logic ---
function initCheckout() {
    const summaryContainer = document.getElementById('checkout-summary-items');
    const subtotalEl = document.getElementById('checkout-subtotal');
    const deliveryEl = document.getElementById('checkout-delivery');
    const totalUsdEl = document.getElementById('checkout-total-usd');
    const totalNgnEl = document.getElementById('checkout-total-ngn');
    const btnPayEl = document.getElementById('btn-pay-now');
    let otpTimerInterval;

    if (!summaryContainer) return;

    // Load Cart from Session Storage
    if (cart.length === 0) {
        summaryContainer.innerHTML = '<div class="cart-empty" style="padding: 1.5rem 0; font-weight:500;">Your cart is empty! Redirecting to menu...</div>';
        setTimeout(() => {
            window.location.href = 'menu.html';
        }, 2200);
        return;
    }

    // Render summary list
    summaryContainer.innerHTML = cart.map(item => `
        <div class="summary-item-row">
            <div>
                <span class="summary-item-name">${item.name}</span>
                <span class="summary-item-qty">x${item.quantity}</span>
            </div>
            <span class="summary-item-price">₦${(item.price * item.quantity).toLocaleString()}</span>
        </div>
    `).join('');

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const delivery = 1500;
    const totalNaira = subtotal + delivery;

    subtotalEl.textContent = `₦${subtotal.toLocaleString()}`;
    deliveryEl.textContent = `₦${delivery.toLocaleString()}`;
    totalUsdEl.textContent = `₦${totalNaira.toLocaleString()}`;
    
    // Hide Naira conversion banner since native currency is Naira now
    const conversionBanner = document.querySelector('.naira-conversion-banner');
    if (conversionBanner) {
        conversionBanner.style.display = 'none';
    }

    btnPayEl.innerHTML = `<i class="fas fa-lock"></i> Pay ₦${totalNaira.toLocaleString()}`;

    // Tab Switching logic
    const tabs = document.querySelectorAll('.payment-tab-btn');
    const forms = document.querySelectorAll('.payment-form-content');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const method = tab.dataset.method;
            forms.forEach(f => f.classList.remove('active'));
            document.getElementById(`form-${method}`).classList.add('active');

            // Update action button text/icons
            if (method === 'card') {
                btnPayEl.innerHTML = `<i class="fas fa-lock"></i> Pay ₦${totalNaira.toLocaleString()}`;
            } else if (method === 'opay') {
                btnPayEl.innerHTML = `<i class="fas fa-paper-plane"></i> Pay with OPay (₦${totalNaira.toLocaleString()})`;
            } else if (method === 'palmpay') {
                btnPayEl.innerHTML = `<i class="fas fa-paper-plane"></i> Pay with PalmPay (₦${totalNaira.toLocaleString()})`;
            }
        });
    });

    // Formatting Inputs
    const cardNumberInput = document.getElementById('card-number');
    if (cardNumberInput) {
        cardNumberInput.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
            let formatted = '';
            for (let i = 0; i < value.length; i++) {
                if (i > 0 && i % 4 === 0) {
                    formatted += ' ';
                }
                formatted += value[i];
            }
            e.target.value = formatted;
            
            // Detect card brand dynamically
            const visaIcon = document.querySelector('.card-brands .fa-cc-visa');
            const mcIcon = document.querySelector('.card-brands .fa-cc-mastercard');
            const discIcon = document.querySelector('.card-brands .fa-cc-discover');
            
            if (value.startsWith('4')) {
                visaIcon.classList.add('active');
                mcIcon.classList.remove('active');
                discIcon.classList.remove('active');
            } else if (value.startsWith('5')) {
                visaIcon.classList.remove('active');
                mcIcon.classList.add('active');
                discIcon.classList.remove('active');
            } else if (value.startsWith('6')) {
                visaIcon.classList.remove('active');
                mcIcon.classList.remove('active');
                discIcon.classList.add('active');
            } else {
                visaIcon.classList.add('active');
                mcIcon.classList.add('active');
                discIcon.classList.remove('active');
            }
        });
    }

    const cardExpiryInput = document.getElementById('card-expiry');
    if (cardExpiryInput) {
        cardExpiryInput.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\//g, '').replace(/[^0-9]/gi, '');
            if (value.length > 2) {
                e.target.value = value.substring(0, 2) + '/' + value.substring(2, 4);
            } else {
                e.target.value = value;
            }
        });
    }

    const cardCvvInput = document.getElementById('card-cvv');
    const cardPinInput = document.getElementById('card-pin');
    [cardCvvInput, cardPinInput].forEach(input => {
        if (input) {
            input.addEventListener('input', (e) => {
                e.target.value = e.target.value.replace(/[^0-9]/g, '');
            });
        }
    });

    const opayPhoneInput = document.getElementById('opay-phone');
    const palmpayPhoneInput = document.getElementById('palmpay-phone');
    [opayPhoneInput, palmpayPhoneInput].forEach(input => {
        if (input) {
            input.addEventListener('input', (e) => {
                e.target.value = e.target.value.replace(/[^0-9]/g, '');
            });
        }
    });

    // OTP Timer
    function startOtpTimer() {
        const resendBtn = document.getElementById('otp-resend');
        if (!resendBtn) return;
        
        resendBtn.classList.add('disabled');
        let secondsLeft = 30;
        resendBtn.textContent = `Resend OTP (${secondsLeft}s)`;
        
        clearInterval(otpTimerInterval);
        otpTimerInterval = setInterval(() => {
            secondsLeft--;
            if (secondsLeft <= 0) {
                clearInterval(otpTimerInterval);
                resendBtn.textContent = 'Resend OTP';
                resendBtn.classList.remove('disabled');
            } else {
                resendBtn.textContent = `Resend OTP (${secondsLeft}s)`;
            }
        }, 1000);
    }

    // OTP Modal trigger
    function openOtpModal(walletName, walletPhone, clientName, clientAddress) {
        const otpModal = document.getElementById('otp-modal');
        const otpLogo = document.getElementById('otp-header-logo');
        const otpDesc = document.getElementById('otp-modal-desc');
        
        if (walletName === 'OPay') {
            otpLogo.innerHTML = `<span style="background:#00b970; color:white; padding: 5px 12px; border-radius: 4px; font-weight:800; font-size:1.2rem; font-family:sans-serif; letter-spacing:-0.5px; display:inline-block; margin-bottom:10px;">OPay</span>`;
        } else {
            otpLogo.innerHTML = `<span style="background:linear-gradient(135deg, #7b2cbf, #ff007f); color:white; padding: 5px 12px; border-radius: 4px; font-weight:800; font-size:1.2rem; font-family:sans-serif; letter-spacing:-0.5px; display:inline-block; margin-bottom:10px;">PalmPay</span>`;
        }
        
        otpDesc.innerHTML = `We sent a 6-digit confirmation OTP to your mobile wallet at <strong>${walletPhone}</strong>. Enter the code below to authorize this transaction.`;
        
        // Clear old inputs
        document.querySelectorAll('.otp-field').forEach(input => input.value = '');
        
        otpModal.classList.add('active');
        document.querySelectorAll('.otp-field')[0].focus();
        startOtpTimer();
        
        // Bind submit OTP action (recreate node to wipe previous listeners)
        const submitBtn = document.getElementById('btn-submit-otp');
        const newSubmitBtn = submitBtn.cloneNode(true);
        submitBtn.parentNode.replaceChild(newSubmitBtn, submitBtn);
        
        newSubmitBtn.addEventListener('click', () => {
            let otpValue = '';
            document.querySelectorAll('.otp-field').forEach(input => otpValue += input.value);
            
            if (otpValue.length < 6) {
                alert('Please enter the full 6-digit verification code.');
                return;
            }
            
            otpModal.classList.remove('active');
            clearInterval(otpTimerInterval);
            
            // Verification Loader
            const loader = document.getElementById('payment-loader');
            const loaderText = document.getElementById('payment-loader-text');
            loader.classList.add('active');
            loaderText.textContent = `Verifying OTP with ${walletName}...`;
            
            setTimeout(() => {
                loaderText.textContent = `Confirming transaction authorization...`;
                setTimeout(() => {
                    loader.classList.remove('active');
                    showCheckoutSuccess(clientName, walletPhone, clientAddress, `${walletName} Wallet`);
                }, 1500);
            }, 1500);
        });
    }

    // Success Screen Render
    function showCheckoutSuccess(name, phone, address, method) {
        // Dynamic Reference ID
        const randomRef = 'REF: MK-' + Math.floor(100000000 + Math.random() * 900000000);
        
        // Save order details to localStorage for tracking page
        const orderDetails = {
            reference: randomRef,
            name: name,
            phone: phone,
            address: address,
            method: method,
            items: JSON.parse(JSON.stringify(cart)), // Deep copy of cart items
            subtotal: subtotal,
            delivery: delivery,
            total: totalNaira,
            timestamp: new Date().toISOString(),
            status: 'placed' // initial status: placed, cooking, transit, delivered
        };
        
        localStorage.setItem('active_order', JSON.stringify(orderDetails));
        
        // Save to order history list
        let orderHistory = JSON.parse(localStorage.getItem('order_history')) || [];
        orderHistory.push(orderDetails);
        localStorage.setItem('order_history', JSON.stringify(orderHistory));

        document.getElementById('receipt-name').textContent = name;
        document.getElementById('receipt-phone').textContent = phone;
        document.getElementById('receipt-address').textContent = address;
        document.getElementById('receipt-method').textContent = method;
        document.getElementById('receipt-total').textContent = `₦${totalNaira.toLocaleString()}`;
        document.getElementById('receipt-ref').textContent = randomRef;
        
        // Toggle view
        document.getElementById('checkout-main-view').style.display = 'none';
        document.getElementById('checkout-success-view').classList.add('active');
        
        // Add direct track order button
        const successActions = document.querySelector('.success-actions');
        if (successActions) {
            let trackBtn = document.getElementById('btn-track-order-success');
            if (!trackBtn) {
                trackBtn = document.createElement('a');
                trackBtn.id = 'btn-track-order-success';
                trackBtn.href = `track.html?ref=${encodeURIComponent(randomRef)}`;
                trackBtn.className = 'btn-order';
                trackBtn.style.background = '#FFA500';
                trackBtn.style.color = '#222';
                trackBtn.style.padding = '0.8rem 2rem';
                trackBtn.style.fontSize = '1rem';
                trackBtn.style.margin = '0';
                trackBtn.textContent = 'Track Your Order';
                successActions.insertBefore(trackBtn, successActions.firstChild);
            }
        }
        
        // Clear shopping cart
        clearCart();
    }

    // Checkout Form Submit Handler
    const form = document.getElementById('checkout-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            // Clear old error messages
            document.querySelectorAll('.error-msg').forEach(el => el.style.display = 'none');

            // Validate delivery fields
            const name = document.getElementById('checkout-name').value.trim();
            const phone = document.getElementById('checkout-phone').value.trim();
            const email = document.getElementById('checkout-email').value.trim();
            const address = document.getElementById('checkout-address').value.trim();

            let isValid = true;
            if (!name) { document.getElementById('err-name').style.display = 'block'; isValid = false; }
            if (!phone || phone.length < 10) { document.getElementById('err-phone').style.display = 'block'; isValid = false; }
            if (!email || !email.includes('@')) { document.getElementById('err-email').style.display = 'block'; isValid = false; }
            if (!address) { document.getElementById('err-address').style.display = 'block'; isValid = false; }

            // Validate active payment fields
            const selectedMethod = document.querySelector('.payment-tab-btn.active').dataset.method;

            if (selectedMethod === 'card') {
                const holder = document.getElementById('card-holder').value.trim();
                const number = document.getElementById('card-number').value.trim().replace(/\s+/g, '');
                const expiry = document.getElementById('card-expiry').value.trim();
                const cvv = document.getElementById('card-cvv').value.trim();
                const pin = document.getElementById('card-pin').value.trim();

                if (!holder) { document.getElementById('err-card-holder').style.display = 'block'; isValid = false; }
                if (number.length < 16) { document.getElementById('err-card-number').style.display = 'block'; isValid = false; }
                if (expiry.length < 5 || !expiry.includes('/')) { document.getElementById('err-card-expiry').style.display = 'block'; isValid = false; }
                if (cvv.length < 3) { document.getElementById('err-card-cvv').style.display = 'block'; isValid = false; }
                if (pin.length < 4) { document.getElementById('err-card-pin').style.display = 'block'; isValid = false; }
            } else if (selectedMethod === 'opay') {
                const oPhone = document.getElementById('opay-phone').value.trim();
                if (oPhone.length < 10) { document.getElementById('err-opay-phone').style.display = 'block'; isValid = false; }
            } else if (selectedMethod === 'palmpay') {
                const pPhone = document.getElementById('palmpay-phone').value.trim();
                if (pPhone.length < 10) { document.getElementById('err-palmpay-phone').style.display = 'block'; isValid = false; }
            }

            if (!isValid) return;

            // Trigger payment loader simulation
            const loader = document.getElementById('payment-loader');
            const loaderText = document.getElementById('payment-loader-text');
            loader.classList.add('active');

            if (selectedMethod === 'card') {
                loaderText.textContent = 'Connecting to Card Gateway...';
                setTimeout(() => {
                    loaderText.textContent = 'Authorizing card details...';
                    setTimeout(() => {
                        loaderText.textContent = 'Verifying card PIN...';
                        setTimeout(() => {
                            loader.classList.remove('active');
                            showCheckoutSuccess(name, phone, address, 'Card Payment');
                        }, 1500);
                    }, 1500);
                }, 1500);
            } else {
                const walletName = selectedMethod === 'opay' ? 'OPay' : 'PalmPay';
                const walletPhone = selectedMethod === 'opay' ? document.getElementById('opay-phone').value.trim() : document.getElementById('palmpay-phone').value.trim();
                
                loaderText.textContent = `Connecting to ${walletName} Gateway...`;
                setTimeout(() => {
                    loaderText.textContent = `Sending authorization code to ${walletPhone}...`;
                    setTimeout(() => {
                        loader.classList.remove('active');
                        openOtpModal(walletName, walletPhone, name, address);
                    }, 1500);
                }, 1500);
            }
        });
    }

    // Bind OTP close button
    const closeOtpBtn = document.getElementById('btn-close-otp');
    if (closeOtpBtn) {
        closeOtpBtn.addEventListener('click', () => {
            document.getElementById('otp-modal').classList.remove('active');
            clearInterval(otpTimerInterval);
        });
    }
}


