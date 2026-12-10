/**
 * ========================================================================
 *  MAIN JAVASCRIPT - ORGANIC FOOD & GROCERY
 *  Simple, Clean & Lightweight Code
 * ========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    // 1. Sticky Navbar & Scroll-to-Top Button
  const nav = document.querySelector('.navigation-wrap');
  const scrollTopBtn = document.getElementById('scrollTopBtn');

  function handleScroll() {
    const scrolled = window.scrollY > 20;

    if (nav) {
        nav.classList.toggle('scroll-on', scrolled);
    }

    if (scrollTopBtn) {
        scrollTopBtn.classList.toggle('active', scrolled);
    }
  }

  window.addEventListener('scroll', handleScroll);
  handleScroll();

// Scroll to Top Button Click
if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}


    // 2. Mobile Nav - Link click hone par menu close karo
    const navCollapse = document.querySelector('.navbar-collapse');
    document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (navCollapse) navCollapse.classList.remove('show');
        });
    });


    // 3. Product / Gallery Filter
    const filterBtns = document.querySelectorAll('.filter-btn');
    const filterItems = document.querySelectorAll('.product-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');
            filterItems.forEach(item => {
                const category = item.getAttribute('data-category');
                item.style.display = (filter === 'all' || category === filter) ? 'block' : 'none';
            });
        });
    });

    // 4. Toast Notification Helper
    function showToast(message) {
        const toastEl = document.getElementById('cartToast');
        if (toastEl) {
            toastEl.querySelector('.toast-body').innerHTML = message;
            new bootstrap.Toast(toastEl, { delay: 3000 }).show();
        }
    }

    // 5. Shopping Cart System
    let cart = [];
    const cartList = document.getElementById('cartItemsList');
    const cartTotal = document.getElementById('cartSubtotal');
    const cartBadges = document.querySelectorAll('.cart-count-badge');

    function updateCart() {
        // Badges update
        const count = cart.reduce((total, item) => total + item.quantity, 0);
        cartBadges.forEach(badge => {
            badge.textContent = count;
            badge.style.display = count > 0 ? 'inline-block' : 'none';
        });

        // Cart List update in Offcanvas
        if (cartList) {
            if (cart.length === 0) {
                cartList.innerHTML = `
                    <div class="text-center py-5 text-muted">
                        <i class="fa-solid fa-basket-shopping fa-3x mb-3 text-secondary opacity-50"></i>
                        <p class="mb-0">Your shopping cart is empty.</p>
                        <a href="product.html" class="main-btn btn-sm mt-3">Shop Now</a>
                    </div>`;
            } else {
                cartList.innerHTML = cart.map((item, index) => `
                    <div class="cart-item">
                        <img src="${item.img}" alt="${item.title}">
                        <div class="cart-item-info">
                            <h6 class="mb-1">${item.title}</h6>
                            <span>$${item.price.toFixed(2)} &times; ${item.quantity} = $${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                        <button class="remove-btn" onclick="removeItem(${index})" title="Remove item">
                            <i class="fa-solid fa-trash-can"></i>
                        </button>
                    </div>
                `).join('');
            }
        }

        // Subtotal Price update
        if (cartTotal) {
            const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
            cartTotal.textContent = `$${subtotal.toFixed(2)}`;
        }
    }

    // Global remove item function
    window.removeItem = function (index) {
        cart.splice(index, 1);
        updateCart();
    };

    // Add to Cart Buttons
    document.querySelectorAll('.add-cart-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const title = btn.getAttribute('data-title') || 'Organic Food';
            const price = parseFloat(btn.getAttribute('data-price')) || 9.99;
            const img = btn.getAttribute('data-img') || 'images/hero-dish.jpg';

            const existing = cart.find(item => item.title === title);
            if (existing) {
                existing.quantity += 1;
            } else {
                cart.push({ title, price, img, quantity: 1 });
            }

            updateCart();
            showToast(`Added <strong>${title}</strong> to cart!`);
        });
    });

    // 6. Lightbox Gallery Modal
    const lightboxModal = document.getElementById('lightboxModal');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');

    if (lightboxModal && lightboxImg) {
        const modal = new bootstrap.Modal(lightboxModal);
        document.querySelectorAll('.gallery-zoom-trigger').forEach(trigger => {
            trigger.addEventListener('click', (e) => {
                e.preventDefault();
                lightboxImg.src = trigger.getAttribute('data-img-src') || trigger.getAttribute('href');
                if (lightboxCaption) {
                    lightboxCaption.textContent = trigger.getAttribute('data-title') || 'Food Gallery';
                }
                modal.show();
            });
        });
    }

    // 7. Animated Number Counters
    const counters = document.querySelectorAll('.counter-val');
    let countDone = false;

    function runCounters() {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-count');
            let count = 0;
            const step = Math.ceil(target / 40);
            const timer = setInterval(() => {
                count += step;
                if (count >= target) {
                    counter.textContent = target.toLocaleString() + '+';
                    clearInterval(timer);
                } else {
                    counter.textContent = count.toLocaleString();
                }
            }, 30);
        });
    }

    if (counters.length > 0) {
        const section = document.querySelector('.counter-section');
        window.addEventListener('scroll', () => {
            if (section && !countDone && section.getBoundingClientRect().top < window.innerHeight) {
                countDone = true;
                runCounters();
            }
        });
        
    }

    // 8. Contact Form Simulation
    const contactForm = document.getElementById('contactForm');
    const formAlert = document.getElementById('formAlert');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button[type="submit"]');
            const originalText = btn.innerHTML;
            btn.disabled = true;
            btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin me-2"></i> Sending...';

            setTimeout(() => {
                btn.disabled = false;
                btn.innerHTML = originalText;
                contactForm.reset();

                if (formAlert) {
                    formAlert.className = 'alert alert-success d-block';
                    formAlert.innerHTML = '<i class="fa-solid fa-circle-check me-2"></i> Thank you! Your message has been sent successfully.';
                    setTimeout(() => {
                        formAlert.className = 'alert alert-success d-none';
                    }, 4000);
                }
            }, 1000);
        });
    }

    // 9. Newsletter Form Submission
    document.querySelectorAll('.newsletter-form').forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = form.querySelector('input[type="email"]');
            if (input && input.value) {
                showToast(`Thank you! <strong>${input.value}</strong> has been subscribed!`);
                input.value = '';
            }
        });
    });
});
