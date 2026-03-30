/**
 * Gugent Main JavaScript
 * Handles: Sidebar Toggles, Form Validation, Comparisons, and UI Animations
 */

$(document).ready(function () {
    "use strict";

    // 1. DASHBOARD SIDEBAR TOGGLE
    // Handles the "hamburger" menu for Agent and User dashboards on mobile
    const toggleSidebar = () => {
        $('.sidebar').toggleClass('active');
        $('.main-content').toggleClass('active');
    };

    $('.sidebar-toggle, .btn-close-sidebar').on('click', function () {
        toggleSidebar();
    });

    // 2. OWL CAROUSEL INITIALIZATION
    // For the "Featured Properties" or "Top Agents" sliders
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
    // Simple local storage to track "Compare" clicks
    let compareList = JSON.parse(localStorage.getItem('gugent_compare')) || [];

    $('.btn-compare').on('click', function (e) {
        e.preventDefault();
        const propertyId = $(this).data('id');
        const propertyName = $(this).closest('.card-body').find('h5').text();

        if (!compareList.includes(propertyId)) {
            if (compareList.length >= 3) {
                alert("You can only compare 3 houses at a time.");
                return;
            }
            compareList.push(propertyId);
            localStorage.setItem('gugent_compare', JSON.stringify(compareList));
            $(this).addClass('text-primary').html("<i class='bx bx-check'></i> Added");
            
            // Show a small toast/alert
            alert(`${propertyName} added to comparison list!`);
        } else {
            alert("This property is already in your comparison list.");
        }
    });

    // 4. FAVORITES (Wishlist) TOGGLE
    $('.btn-wishlist').on('click', function () {
        $(this).find('i').toggleClass('bx-heart bxs-heart text-danger');
        const isSaved = $(this).find('i').hasClass('bxs-heart');
        console.log(isSaved ? "Saved to favorites" : "Removed from favorites");
    });

    // 5. AGENT VERIFICATION FORM LOGIC
    // Simple front-end check for the verification page
    $('#verificationForm').on('submit', function (e) {
        const fileInput = $(this).find('input[type="file"]');
        if (fileInput.get(0).files.length === 0) {
            e.preventDefault();
            alert("Please upload your NIN or CAC document for verification.");
        } else {
            // In a real app, this would be an AJAX call
            alert("Documents submitted successfully! Our team will review your profile within 24 hours.");
        }
    });

    // 6. DYNAMIC SEARCH FILTER
    // Updates the placeholder based on property type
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



