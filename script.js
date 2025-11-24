// Product Data
const products = [
    { id: 1, name: "Nike Air Max 270", price: 2499, brand: "nike", image: "https://static.nike.com/a/images/t_default/s6dp2gck3oukxj9csz5y/AIR+MAX+270.png", rating: 4.5 },
    { id: 2, name: "Nike Air Force 1", price: 2899, brand: "nike", image: "https://images.unsplash.com/photo-1543508282-6319a3e2621f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80", rating: 5 },
    { id: 3, name: "Air Jordan 1 Retro High", price: 3299, brand: "jordan", image: "https://clothingbrothers.co.za/wp-content/uploads/2020/12/555088-010_a4_pair.png", rating: 4 },
    { id: 4, name: "Nike Kyrie 7 TB", price: 2799, brand: "other", image: "https://images.unsplash.com/photo-1605348532760-6753d2c43329?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80", rating: 4.5 },
    { id: 5, name: "Converse Play", price: 1899, brand: "other", image: "https://images.unsplash.com/photo-1542280756-74b2f55e73ab?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80", rating: 4 },
    { id: 6, name: "Adidas Samba", price: 1799, brand: "adidas", image: "https://d2ob0iztsaxy5v.cloudfront.net/product/270155/2701551220m7_zm.jpg", rating: 4.5 },
    { id: 7, name: "Nike Shox", price: 2299, brand: "nike", image: "https://limitedsupply.co.za/cdn/shop/files/164950567-1200-1600_1200x1200.jpg?v=1732779168", rating: 3.5 },
    { id: 8, name: "Nike Air Max 98", price: 2699, brand: "nike", image: "https://thumblr.uniid.it/product/193435/ff64bfe84c8f.jpg?width=3840&format=webp&q=75", rating: 4 },
    { id: 9, name: "Nike Air Max 97", price: 2599, brand: "nike", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTk7D1joOz7u3jS6Bfnq2xwomnPsA3PhVVz9w&s", rating: 4.5 },
    { id: 10, name: "Nike Air Max TW", price: 1999, brand: "nike", image: "https://www.nike.sa/dw/image/v2/BDVB_PRD/on/demandware.static/-/Sites-akeneo-master-catalog/default/dw9a3a5d54/nk/ba0/0/0/0/1/e/ba00001e_fcb7_4b0e_be85_4bbfd49b6255.jpg?sw=700&sh=700&sm=fit&q=100&strip=false", rating: 5 },
    { id: 11, name: "Timberland Boots", price: 3499, brand: "other", image: "https://timberland.co.za/cdn/shop/products/12809713-HERO2.png?v=1681992319", rating: 4.5 },
    { id: 12, name: "Converse All Star", price: 1699, brand: "other", image: "https://www.fandc.co.za/wp-content/uploads/2024/04/SKU-0116152-Converse-Chuck-Taylor-All-Star-Platform-Slacker-Blue-White-Black-copy.webp", rating: 4 },
    { id: 13, name: "Nike Air Jordan 4", price: 3799, brand: "jordan", image: "https://static.nike.com/a/images/w_1280,q_auto,f_auto/1874a78b-2b9a-4cbf-8599-759a5d3b5bff/air-jordan-4-white-cement-fv5029-100-release-date.jpg", rating: 5 },
    { id: 14, name: "Nike Dunk Low", price: 2199, brand: "nike", image: "https://sneakernews.com/wp-content/uploads/2021/03/Nike-Dunk-Low-UB-DD1391-102-04.jpg?w=1140", rating: 4.5 },
    { id: 15, name: "Adidas NMD R1", price: 2399, brand: "adidas", image: "https://sneakernews.com/wp-content/uploads/2018/08/adidas-nmd-black-boost-buy-now-3.jpg?w=780&h=550&crop=1", rating: 4 },
    { id: 16, name: "Jordan 11 Retro", price: 3899, brand: "jordan", image: "https://tse1.mm.bing.net/th/id/OIP.2qqOdNq2A3ixSLtcNmUhxAHaFw?rs=1&pid=ImgDetMain&o=7&rm=3", rating: 5 },
    { id: 17, name: "New Balance 550", price: 1899, brand: "other", image: "https://sneakernews.com/wp-content/uploads/2022/12/new-balance-550-beige-vintage-indigo-bb550pla-lead.jpg?w=1140", rating: 4 },
    { id: 18, name: "Nike Air Max 90", price: 2299, brand: "nike", image: "https://image-cdn.hypb.st/https://hypebeast.com/image/2023/11/nike-air-max-90-gore-tex-infrared-fd5810-101-release-3.jpg?cbr=1&q=90", rating: 4.5 },
    { id: 19, name: "Adidas Superstar", price: 1799, brand: "adidas", image: "https://assets.atmos-tokyo.com/items/L/if9995-1.jpg", rating: 4 },
    { id: 20, name: "Jordan 3 Retro", price: 3599, brand: "jordan", image: "https://cdn.shopify.com/s/files/1/0661/3923/products/CZ64311002_1024x1024.jpg?v=1598116964", rating: 4.5 },
    { id: 21, name: "Nike Blazer Mid", price: 2099, brand: "nike", image: "https://tse1.mm.bing.net/th/id/OIP.7lFHHswKiEDDjEGZpZdKrwHaFS?rs=1&pid=ImgDetMain&o=7&rm=3", rating: 4 },
    { id: 22, name: "Adidas Gazelle", price: 1699, brand: "adidas", image: "https://m.media-amazon.com/images/I/61a9oLIJvLL._AC_SR768,1024_.jpg", rating: 4.5 },
    { id: 23, name: "Jordan 5 Retro", price: 3699, brand: "jordan", image: "https://tse3.mm.bing.net/th/id/OIP.0Gth7-I2rM_15kYMo8jp3gHaFS?rs=1&pid=ImgDetMain&o=7&rm=3", rating: 4 },
    { id: 24, name: "Nike Cortez", price: 1599, brand: "nike", image: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/ec3954a1-f922-4436-ae3a-781769802626/cortez-mens-shoes-SxhPXX.png", rating: 3.5 },
    { id: 25, name: "Adidas Yeezy Boost 350", price: 4499, brand: "adidas", image: "https://courtorder.co.za/cdn/shop/products/adidas-yeezy-boost-350-v2-cream-triple-white-unisex-sneakers-15423840878688_800x.jpg?v=1655662512", rating: 5 },
    { id: 26, name: "Jordan 6 Retro", price: 3799, brand: "jordan", image: "https://www.kickgame.co.uk/cdn/shop/products/air-jordan-6-retro-unc-384664-006_4.jpg?v=1637587720&width=1024", rating: 4.5 },
    { id: 27, name: "Nike React Element 55", price: 2399, brand: "nike", image: "https://th.bing.com/th/id/R.542e9968533ed9d01ab1a3e459db99ac?rik=XfN0YSYmVSPvyQ&pid=ImgRaw&r=0", rating: 4 },
    { id: 28, name: "Adidas ZX 2K Boost", price: 2199, brand: "adidas", image: "https://cdn.sanity.io/images/c1chvb1i/production/6daa010378c806702d68373b38f401bcf237eda3-6423x4282.jpg?rect=1362,589,4068,2991", rating: 4.5 },
    { id: 29, name: "Jordan 12 Retro", price: 3999, brand: "jordan", image: "https://th.bing.com/th/id/R.a93947ead65ef0ab3b48bcafd64cdcc6?rik=2xEL7hHgeATmxw&riu=http%3a%2f%2fwww.soleracks.com%2fwp-content%2fuploads%2f2016%2f09%2fAIR-JORDAN-12-RETRO-BLACK.jpg&ehk=CKNV%2fszMSsC8ojZNluxePAR1Cm21s17KRqx7aFnieJk%3d&risl=&pid=ImgRaw&r=0", rating: 5 },
    { id: 30, name: "Nike VaporMax", price: 2999, brand: "nike", image: "https://i8.amplience.net/i/jpl/jd_009090_a?v=1", rating: 4.5 },
    { id: 31, name: "Adidas Nite Jogger", price: 2099, brand: "adidas", image: "https://sneakernews.com/wp-content/uploads/2019/03/adidas-nite-jogger-grey-green-orange-bd7956-2.jpg?w=1140", rating: 4 },
    { id: 32, name: "Jordan 13 Retro", price: 3899, brand: "jordan", image: "https://tse2.mm.bing.net/th/id/OIP.toPtIl-8qkXYEsb0PgRkPgHaFw?rs=1&pid=ImgDetMain&o=7&rm=3", rating: 4.5 }
];

// Cart functionality
let cart = [];
let selectedSizes = {};
let currentUser = null;

// DOM Elements
let cartIcon, cartModal, closeCart, overlay, cartItems, cartTotal, cartCount, productContainer, filterButtons;
let authModal, closeAuth, authTabs, loginForm, signupForm, customerLoginForm, employeeLoginForm, customerSignupForm;
let loginRoleOptions, userProfile, userAvatar, userName, loginLink, signupLink, employeeLoginLink, logoutLink;

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    initializeElements();
    displayProducts();
    setupEventListeners();
    checkUserStatus();
});

// Initialize DOM elements
function initializeElements() {
    cartIcon = document.getElementById('cart-icon');
    cartModal = document.getElementById('cart-modal');
    closeCart = document.getElementById('close-cart');
    overlay = document.getElementById('overlay');
    cartItems = document.getElementById('cart-items');
    cartTotal = document.getElementById('cart-total');
    cartCount = document.querySelector('.cart-count');
    productContainer = document.getElementById('product-container');
    filterButtons = document.querySelectorAll('.filter-btn');
    authModal = document.getElementById('auth-modal');
    closeAuth = document.getElementById('close-auth');
    authTabs = document.querySelectorAll('.auth-tab');
    loginForm = document.getElementById('login-form');
    signupForm = document.getElementById('signup-form');
    customerLoginForm = document.getElementById('customer-login');
    employeeLoginForm = document.getElementById('employee-login');
    customerSignupForm = document.getElementById('customer-signup');
    loginRoleOptions = document.querySelectorAll('#login-role .role-option');
    userProfile = document.getElementById('user-profile');
    userAvatar = document.getElementById('user-avatar');
    userName = document.getElementById('user-name');
    loginLink = document.getElementById('login-link');
    signupLink = document.getElementById('signup-link');
    employeeLoginLink = document.getElementById('employee-login-link');
    logoutLink = document.getElementById('logout-link');
}

// Display products
function displayProducts(filter = 'all') {
    // Check if product container exists (only on index.html)
    if (!productContainer) {
        console.log('Product container not found - probably not on products page');
        return;
    }
    
    productContainer.innerHTML = '';
    
    const filteredProducts = filter === 'all' 
        ? products 
        : products.filter(product => product.brand === filter);
    
    filteredProducts.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.setAttribute('data-brand', product.brand);
        
        // Generate star rating
        const stars = generateStarRating(product.rating);
        
        productCard.innerHTML = `
            <div class="product-badge">${getRandomBadge()}</div>
            <img src="${product.image}" alt="${product.name}" class="product-img">
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <div class="product-rating">
                    ${stars}
                </div>
                <p class="product-price">R ${product.price.toLocaleString()}</p>
                
                <div class="size-selector" id="size-selector-${product.id}">
                    <div class="size-option" data-size="7">7</div>
                    <div class="size-option" data-size="8">8</div>
                    <div class="size-option" data-size="9">9</div>
                    <div class="size-option" data-size="10">10</div>
                    <div class="size-option" data-size="11">11</div>
                </div>
                
                <div class="product-actions">
                    <button class="product-btn add-to-cart" data-id="${product.id}" data-name="${product.name}" data-price="${product.price}">Add to Cart</button>
                    <button class="product-btn select-size" data-target="size-selector-${product.id}">Select Size</button>
                </div>
            </div>
        `;
        
        productContainer.appendChild(productCard);
    });
    
    // Reattach event listeners for new elements
    attachProductEventListeners();
}

// Generate star rating HTML
function generateStarRating(rating) {
    let stars = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    
    return stars;
}

// Get random badge
function getRandomBadge() {
    const badges = ['New', 'Popular', 'Limited', 'Sale', 'Bestseller'];
    return badges[Math.floor(Math.random() * badges.length)];
}

// Setup event listeners
function setupEventListeners() {
    // Header scroll effect
    window.addEventListener('scroll', function() {
        const header = document.querySelector('header');
        if (header && window.scrollY > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
        } else if (header) {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
        }
    });
    
    // Scroll to top button
    const scrollTop = document.querySelector('.scroll-top');
    
    if (scrollTop) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 300) {
                scrollTop.classList.add('active');
            } else {
                scrollTop.classList.remove('active');
            }
        });
        
        scrollTop.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // Contact Form Submission (JavaScript only - no PHP needed)
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;
            
            // Simple validation
            if (!name || !email || !subject || !message) {
                alert('Please fill in all fields.');
                return;
            }
            
            if (!validateEmail(email)) {
                alert('Please enter a valid email address.');
                return;
            }
            
            const submitButton = this.querySelector('button[type="submit"]');
            const originalText = submitButton.textContent;
            
            // Show loading state
            submitButton.textContent = 'Sending...';
            submitButton.disabled = true;
            
            // Simulate form submission (since we can't actually send email from local file)
            setTimeout(() => {
                alert('Thank you for your message! We will get back to you soon.\n\nName: ' + name + '\nEmail: ' + email + '\nSubject: ' + subject + '\nMessage: ' + message);
                this.reset();
                
                // Reset button state
                submitButton.textContent = originalText;
                submitButton.disabled = false;
            }, 1500);
        });
    }
    
    // Email validation function
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
    
    // Newsletter Form Submission
    const newsletterBtn = document.querySelector('.newsletter-btn');
    if (newsletterBtn) {
        newsletterBtn.addEventListener('click', function() {
            const emailInput = document.querySelector('.newsletter-input');
            if (emailInput && emailInput.value) {
                alert('Thank you for subscribing to our newsletter!');
                emailInput.value = '';
            } else {
                alert('Please enter your email address.');
            }
        });
    }
    
    // Cart modal functionality
    if (cartIcon && cartModal && closeCart && overlay) {
        cartIcon.addEventListener('click', function() {
            cartModal.classList.add('active');
            overlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
        
        closeCart.addEventListener('click', function() {
            cartModal.classList.remove('active');
            overlay.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
        
        overlay.addEventListener('click', function() {
            cartModal.classList.remove('active');
            overlay.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    }
    
    // Filter buttons
    if (filterButtons && filterButtons.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Remove active class from all buttons
                filterButtons.forEach(btn => btn.classList.remove('active'));
                
                // Add active class to clicked button
                this.classList.add('active');
                
                // Filter products
                const filter = this.getAttribute('data-filter');
                displayProducts(filter);
            });
        });
    }
    
    // Auth modal functionality
    if (loginLink && authModal) {
        loginLink.addEventListener('click', function(e) {
            e.preventDefault();
            authModal.classList.add('active');
            document.body.style.overflow = 'hidden';
            switchToTab('login');
        });
    }
    
    if (signupLink && authModal) {
        signupLink.addEventListener('click', function(e) {
            e.preventDefault();
            authModal.classList.add('active');
            document.body.style.overflow = 'hidden';
            switchToTab('signup');
        });
    }
    
    if (employeeLoginLink && authModal) {
        employeeLoginLink.addEventListener('click', function(e) {
            e.preventDefault();
            authModal.classList.add('active');
            document.body.style.overflow = 'hidden';
            switchToTab('login');
            // Set employee role
            if (loginRoleOptions && loginRoleOptions.length > 0) {
                loginRoleOptions.forEach(option => {
                    option.classList.remove('selected');
                    if (option.getAttribute('data-role') === 'employee') {
                        option.classList.add('selected');
                    }
                });
                updateLoginForm();
            }
        });
    }
    
    if (closeAuth && authModal) {
        closeAuth.addEventListener('click', function() {
            authModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    }
    
    if (authModal) {
        authModal.addEventListener('click', function(e) {
            if (e.target === authModal) {
                authModal.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    }
    
    // Auth tabs
    if (authTabs && authTabs.length > 0) {
        authTabs.forEach(tab => {
            tab.addEventListener('click', function() {
                const tabName = this.getAttribute('data-tab');
                switchToTab(tabName);
            });
        });
    }
    
    // Login role options
    if (loginRoleOptions && loginRoleOptions.length > 0) {
        loginRoleOptions.forEach(option => {
            option.addEventListener('click', function() {
                loginRoleOptions.forEach(opt => opt.classList.remove('selected'));
                this.classList.add('selected');
                updateLoginForm();
            });
        });
    }
    
    // Login forms
    if (customerLoginForm) {
        customerLoginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;
            
            // Simple validation
            if (email && password) {
                loginUser(email, password, 'customer');
            } else {
                alert('Please fill in all fields');
            }
        });
    }
    
    if (employeeLoginForm) {
        employeeLoginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const employeeId = document.getElementById('employee-id').value;
            const password = document.getElementById('employee-password').value;
            
            // Simple validation
            if (employeeId && password) {
                loginUser(employeeId, password, 'employee');
            } else {
                alert('Please fill in all fields');
            }
        });
    }
    
    // Signup form
    if (customerSignupForm) {
        customerSignupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('signup-name').value;
            const email = document.getElementById('signup-email').value;
            const password = document.getElementById('signup-password').value;
            const confirm = document.getElementById('signup-confirm').value;
            
            // Simple validation
            if (name && email && password && confirm) {
                if (password !== confirm) {
                    alert('Passwords do not match');
                    return;
                }
                signupUser(name, email, password);
            } else {
                alert('Please fill in all fields');
            }
        });
    }
    
    // User profile dropdown
    if (userProfile) {
        userProfile.addEventListener('click', function() {
            this.classList.toggle('active');
        });
    }
    
    // Logout
    if (logoutLink) {
        logoutLink.addEventListener('click', function(e) {
            e.preventDefault();
            logoutUser();
        });
    }
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 100,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Attach event listeners to product elements
function attachProductEventListeners() {
    // Size selection functionality
    document.querySelectorAll('.select-size').forEach(button => {
        button.addEventListener('click', function() {
            const targetId = this.getAttribute('data-target');
            const sizeSelector = document.getElementById(targetId);
            
            if (!sizeSelector) return;
            
            // Hide all other size selectors
            document.querySelectorAll('.size-selector').forEach(selector => {
                if (selector.id !== targetId) {
                    selector.style.display = 'none';
                }
            });
            
            // Toggle the current size selector
            if (sizeSelector.style.display === 'flex') {
                sizeSelector.style.display = 'none';
            } else {
                sizeSelector.style.display = 'flex';
            }
        });
    });
    
    // Size option selection
    document.querySelectorAll('.size-option').forEach(option => {
        option.addEventListener('click', function() {
            const sizeSelector = this.closest('.size-selector');
            if (!sizeSelector) return;
            
            const productId = sizeSelector.id.split('-')[2];
            
            // Remove selected class from all options in this selector
            sizeSelector.querySelectorAll('.size-option').forEach(opt => {
                opt.classList.remove('selected');
            });
            
            // Add selected class to clicked option
            this.classList.add('selected');
            
            // Store the selected size for this product
            selectedSizes[productId] = this.getAttribute('data-size');
            
            // Hide the size selector after selection
            setTimeout(() => {
                sizeSelector.style.display = 'none';
            }, 500);
        });
    });
    
    // Add to cart functionality
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function() {
            const productId = this.getAttribute('data-id');
            const productName = this.getAttribute('data-name');
            const productPrice = parseInt(this.getAttribute('data-price'));
            
            // Check if a size has been selected
            if (!selectedSizes[productId]) {
                alert('Please select a size first!');
                // Show the size selector for this product
                const sizeSelector = document.getElementById(`size-selector-${productId}`);
                if (sizeSelector) {
                    sizeSelector.style.display = 'flex';
                }
                return;
            }
            
            // Add product to cart
            const cartItem = {
                id: productId,
                name: productName,
                price: productPrice,
                size: selectedSizes[productId],
                image: this.closest('.product-card').querySelector('.product-img').src
            };
            
            cart.push(cartItem);
            updateCart();
            
            // Show success message
            const originalText = this.textContent;
            this.textContent = 'Added!';
            this.style.backgroundColor = '#4ecdc4';
            
            setTimeout(() => {
                this.textContent = originalText;
                this.style.backgroundColor = '';
            }, 2000);
        });
    });
}

// Update cart display
function updateCart() {
    // Update cart count
    if (cartCount) {
        cartCount.textContent = cart.length;
    }
    
    // Update cart items
    if (cartItems) {
        if (cart.length === 0) {
            cartItems.innerHTML = `
                <div class="empty-cart">
                    <i class="fas fa-shopping-bag"></i>
                    <p>Your cart is empty</p>
                </div>
            `;
        } else {
            let itemsHTML = '';
            let total = 0;
            
            cart.forEach((item, index) => {
                total += item.price;
                itemsHTML += `
                    <div class="cart-item">
                        <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                        <div class="cart-item-details">
                            <h4 class="cart-item-name">${item.name}</h4>
                            <p class="cart-item-size">Size: ${item.size}</p>
                            <p class="cart-item-price">R ${item.price.toLocaleString()}</p>
                        </div>
                        <i class="fas fa-times cart-item-remove" data-index="${index}"></i>
                    </div>
                `;
            });
            
            cartItems.innerHTML = itemsHTML;
            
            // Add event listeners to remove buttons
            document.querySelectorAll('.cart-item-remove').forEach(button => {
                button.addEventListener('click', function() {
                    const index = parseInt(this.getAttribute('data-index'));
                    cart.splice(index, 1);
                    updateCart();
                });
            });
        }
    }
    
    // Update total
    if (cartTotal) {
        cartTotal.textContent = `R ${cart.reduce((sum, item) => sum + item.price, 0).toLocaleString()}`;
    }
}

// Checkout button
const checkoutBtn = document.querySelector('.checkout-btn');
if (checkoutBtn) {
    checkoutBtn.addEventListener('click', function() {
        if (cart.length === 0) {
            alert('Your cart is empty!');
            return;
        }
        
        alert(`Thank you for your order! Total: R ${cart.reduce((sum, item) => sum + item.price, 0).toLocaleString()}`);
        cart = [];
        updateCart();
        if (cartModal) cartModal.classList.remove('active');
        if (overlay) overlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
}

// Auth functions
function switchToTab(tabName) {
    // Update tabs
    if (authTabs && authTabs.length > 0) {
        authTabs.forEach(tab => {
            if (tab.getAttribute('data-tab') === tabName) {
                tab.classList.add('active');
            } else {
                tab.classList.remove('active');
            }
        });
    }
    
    // Update forms
    if (tabName === 'login') {
        if (loginForm) loginForm.classList.add('active');
        if (signupForm) signupForm.classList.remove('active');
        const authTitle = document.getElementById('auth-title');
        const authSubtitle = document.getElementById('auth-subtitle');
        if (authTitle) authTitle.textContent = 'Welcome to Sneakerverse';
        if (authSubtitle) authSubtitle.textContent = 'Sign in to your account';
    } else {
        if (loginForm) loginForm.classList.remove('active');
        if (signupForm) signupForm.classList.add('active');
        const authTitle = document.getElementById('auth-title');
        const authSubtitle = document.getElementById('auth-subtitle');
        if (authTitle) authTitle.textContent = 'Create an Account';
        if (authSubtitle) authSubtitle.textContent = 'Join the Sneakerverse community';
    }
}

function updateLoginForm() {
    const selectedRole = document.querySelector('#login-role .role-option.selected');
    if (!selectedRole) return;
    
    const role = selectedRole.getAttribute('data-role');
    
    if (role === 'customer') {
        if (customerLoginForm) customerLoginForm.style.display = 'block';
        if (employeeLoginForm) employeeLoginForm.style.display = 'none';
    } else {
        if (customerLoginForm) customerLoginForm.style.display = 'none';
        if (employeeLoginForm) employeeLoginForm.style.display = 'block';
    }
}

function loginUser(identifier, password, role) {
    // In a real app, this would be an API call
    // For demo purposes, we'll simulate a successful login
    
    // Store user data
    currentUser = {
        name: role === 'customer' ? 'Mashele Louis' : 'Employee User',
        email: role === 'customer' ? identifier : `${identifier}@sneakerverse.co.za`,
        role: role
    };
    
    // Update UI
    updateUserUI();
    
    // Close modal
    if (authModal) {
        authModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
    
    // Show success message
    alert(`Successfully logged in as ${currentUser.name}`);
    
    // Reset forms
    if (customerLoginForm) customerLoginForm.reset();
    if (employeeLoginForm) employeeLoginForm.reset();
}

function signupUser(name, email, password) {
    // In a real app, this would be an API call
    // For demo purposes, we'll simulate a successful signup
    
    // Store user data
    currentUser = {
        name: name,
        email: email,
        role: 'customer'
    };
    
    // Update UI
    updateUserUI();
    
    // Close modal
    if (authModal) {
        authModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
    
    // Show success message
    alert(`Account created successfully! Welcome to Sneakerverse, ${name}`);
    
    // Reset form
    if (customerSignupForm) customerSignupForm.reset();
}

function logoutUser() {
    currentUser = null;
    updateUserUI();
    alert('You have been logged out');
}

function checkUserStatus() {
    // Check if user is logged in (in a real app, this would check localStorage or a session)
    // For demo purposes, we'll just update the UI based on currentUser
    updateUserUI();
}

function updateUserUI() {
    if (currentUser) {
        // User is logged in
        if (userAvatar) userAvatar.textContent = currentUser.name.charAt(0).toUpperCase();
        if (userName) userName.textContent = currentUser.name;
        
        // Show logout link, hide login/signup links
        if (loginLink) loginLink.style.display = 'none';
        if (signupLink) signupLink.style.display = 'none';
        if (employeeLoginLink) employeeLoginLink.style.display = 'none';
        if (logoutLink) logoutLink.style.display = 'block';
    } else {
        // User is not logged in
        if (userAvatar) userAvatar.textContent = 'U';
        if (userName) userName.textContent = 'Guest';
        
        // Show login/signup links, hide logout link
        if (loginLink) loginLink.style.display = 'block';
        if (signupLink) signupLink.style.display = 'block';
        if (employeeLoginLink) employeeLoginLink.style.display = 'block';
        if (logoutLink) logoutLink.style.display = 'none';
    }
}