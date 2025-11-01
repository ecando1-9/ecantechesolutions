document.addEventListener("DOMContentLoaded", function() {

    // --- Mobile Navigation Toggle ---
    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");
    const navLinkItems = document.querySelectorAll(".nav-link");

    // Toggle menu on burger click
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
        menuToggle.classList.toggle("active");
    });

    // Close menu when a nav link is clicked (for single-page nav)
    navLinkItems.forEach(link => {
        link.addEventListener("click", () => {
            if (navLinks.classList.contains("active")) {
                navLinks.classList.remove("active");
                menuToggle.classList.remove("active");
            }
        });
    });

    // --- Form Submission (No Backend) ---
    const contactForm = document.getElementById("contact-form");
    const applicationForm = document.getElementById("application-form");

    if (contactForm) {
        contactForm.addEventListener("submit", function(e) {
            e.preventDefault(); // Prevent actual submission
            alert("Thank you for your message! We will get back to you soon.");
            contactForm.reset(); // Clear the form
        });
    }

    if (applicationForm) {
        applicationForm.addEventListener("submit", function(e) {
            e.preventDefault(); // Prevent actual submission
            alert("Thank you! Your application has been submitted.");
            applicationForm.reset(); // Clear the form
        });
    }

    // --- Fade-in on Scroll Animation ---
    const fadeElements = document.querySelectorAll(".fade-in");

    const observerOptions = {
        root: null, // observes intersections relative to the viewport
        rootMargin: "0px",
        threshold: 0.1 // 10% of the element must be visible
    };

    const observerCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target); // Stop observing once it's visible
            }
        });
    };

    const scrollObserver = new IntersectionObserver(observerCallback, observerOptions);

    fadeElements.forEach(el => {
        scrollObserver.observe(el);
    });

});
