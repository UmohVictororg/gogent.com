/**
 * Gugent Main JavaScript
 * Handles: Sidebar Toggles, Form Validation, Comparisons, UI Animations,
 *          Scroll Effects, Counters, Toasts, Back-to-Top, and more.
 */

// =============================================
// UTILITY: Toast Notification System
// =============================================
function showToast(message, type = 'info') {
    const existing = document.querySelector('.gugent-toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = `gugent-toast ${type}`;
    toast.innerHTML = `<i class='bx ${type === 'success' ? 'bxs-check-circle' : type === 'error' ? 'bxs-error-circle' : 'bxs-info-circle'} me-2'></i> ${message}`;
    document.body.appendChild(toast);

    requestAnimationFrame(() => {
        toast.classList.add('show');
    });

    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 400);
    }, 3500);
}

// =============================================
// SCROLL ANIMATIONS (Intersection Observer)
// =============================================
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.fade-up, .fade-left, .fade-right, .scale-in');
    if (!animatedElements.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    animatedElements.forEach(el => observer.observe(el));
}

// =============================================
// ANIMATED COUNTERS
// =============================================
function initCounters() {
    const counters = document.querySelectorAll('[data-counter]');
    if (!counters.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = el.getAttribute('data-counter');
                const suffix = el.getAttribute('data-suffix') || '';
                const numericTarget = parseFloat(target.replace(/[^0-9.]/g, ''));
                const duration = 2000;
                const startTime = performance.now();

                function animate(currentTime) {
                    const elapsed = currentTime - startTime;
                    const progress = Math.min(elapsed / duration, 1);
                    const eased = 1 - Math.pow(1 - progress, 3);
                    const current = Math.floor(eased * numericTarget);

                    if (numericTarget >= 1000) {
                        el.textContent = (current / 1000).toFixed(current >= 1000 ? 0 : 1) + 'k' + suffix;
                    } else {
                        el.textContent = current.toLocaleString() + suffix;
                    }

                    if (progress < 1) {
                        requestAnimationFrame(animate);
                    } else {
                        el.textContent = target + suffix;
                    }
                }

                requestAnimationFrame(animate);
                observer.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(el => observer.observe(el));
}

// =============================================
// BACK TO TOP BUTTON
// =============================================
function initBackToTop() {
    const btn = document.createElement('button');
    btn.className = 'back-to-top';
    btn.innerHTML = "<i class='bx bx-chevron-up'></i>";
    btn.setAttribute('aria-label', 'Back to top');
    document.body.appendChild(btn);

    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            btn.classList.add('show');
        } else {
            btn.classList.remove('show');
        }
    });

    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// =============================================
// NAVBAR SCROLL EFFECT
// =============================================
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar.sticky-top');
    if (!navbar) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// =============================================
// PROPERTY IMAGE GALLERY (Details Page)
// =============================================
function initImageGallery() {
    const mainImg = document.getElementById('mainPropertyImage');
    const thumbs = document.querySelectorAll('.gallery-thumb');
    if (!mainImg || !thumbs.length) return;

    thumbs.forEach(thumb => {
        thumb.addEventListener('click', function () {
            mainImg.src = this.querySelector('img').src;
            thumbs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

// =============================================
// INITIALIZE ON DOM READY
// =============================================
document.addEventListener('DOMContentLoaded', function () {
    initScrollAnimations();
    initCounters();
    initBackToTop();
    initNavbarScroll();
    initImageGallery();
});

// =============================================
// JQUERY-DEPENDENT FEATURES
// =============================================
if (typeof jQuery !== 'undefined') {
    $(document).ready(function () {
        "use strict";

        // 1. DASHBOARD SIDEBAR TOGGLE
        const toggleSidebar = () => {
            $('.sidebar').toggleClass('active');
            $('.main-content').toggleClass('active');
        };

        $('.sidebar-toggle, .btn-close-sidebar').on('click', function () {
            toggleSidebar();
        });

        // 2. OWL CAROUSEL INITIALIZATION
        if ($('.owl-carousel').length > 0) {
            $('.owl-carousel').owlCarousel({
                loop: true,
                margin: 20,
                nav: false,
                dots: true,
                autoplay: true,
                autoplayTimeout: 5000,
                responsive: {
                    0: { items: 1 },
                    768: { items: 2 },
                    1000: { items: 3 }
                }
            });
        }

        // 3. PROPERTY COMPARISON LOGIC
        let compareList = JSON.parse(localStorage.getItem('gugent_compare')) || [];

        $('.btn-compare').on('click', function (e) {
            e.preventDefault();
            const propertyId = $(this).data('id');
            const propertyName = $(this).closest('.card-body').find('h5').text();

            if (!compareList.includes(propertyId)) {
                if (compareList.length >= 3) {
                    showToast("You can only compare 3 houses at a time.", "error");
                    return;
                }
                compareList.push(propertyId);
                localStorage.setItem('gugent_compare', JSON.stringify(compareList));
                $(this).addClass('text-primary').html("<i class='bx bx-check'></i> Added");
                showToast(`${propertyName} added to comparison!`, "success");
            } else {
                showToast("Already in your comparison list.", "info");
            }
        });

        // 4. FAVORITES (Wishlist) TOGGLE
        $('.btn-wishlist').on('click', function () {
            $(this).find('i').toggleClass('bx-heart bxs-heart text-danger');
            const isSaved = $(this).find('i').hasClass('bxs-heart');
            showToast(isSaved ? "Saved to favorites!" : "Removed from favorites.", isSaved ? "success" : "info");
        });

        // 5. AGENT VERIFICATION FORM LOGIC
        $('#verificationForm').on('submit', function (e) {
            const fileInput = $(this).find('input[type="file"]');
            if (fileInput.get(0).files.length === 0) {
                e.preventDefault();
                showToast("Please upload your NIN or CAC document.", "error");
            } else {
                showToast("Documents submitted! Review within 24 hours.", "success");
            }
        });

        // 6. DYNAMIC SEARCH FILTER
        $('select[name="property_type"]').on('change', function() {
            const val = $(this).val();
            const searchInput = $('input[name="main_search"]');
            if(val === 'land') {
                searchInput.attr('placeholder', 'Enter acreage or location...');
            } else {
                searchInput.attr('placeholder', 'Enter city or estate name...');
            }
        });

        // 7. DASHBOARD LOGOUT CONFIRMATION
        $('.btn-logout').on('click', function (e) {
            if (!confirm("Are you sure you want to sign out?")) {
                e.preventDefault();
            }
        });
    });
}
