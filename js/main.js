// Main JavaScript

import {
    debounce,
    throttle,
    prefersReducedMotion,
    isValidEmail,
    smoothScrollTo,
    getInitialTheme,
    setStoredTheme,
    applyTheme,
    toggleClass
} from './utils.js';

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initNavigation();
    initScrollAnimations();
    initTestimonialsSlider();
    initFAQAccordion();
    initNewsletterForm();
    initContactForm();
    initSmoothScroll();
});

// ============================================
// Theme Toggle (Dark/Light Mode)
// ============================================

function initTheme() {
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = themeToggle?.querySelector('.theme-toggle__icon');

    if (!themeToggle) return;

    // Apply initial theme
    const initialTheme = getInitialTheme();
    applyTheme(initialTheme);
    updateThemeIcon(themeIcon, initialTheme);

    // Toggle theme on click
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

        applyTheme(newTheme);
        setStoredTheme(newTheme);
        updateThemeIcon(themeIcon, newTheme);
    });

    // Listen for system theme changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem('theme')) {
            const newTheme = e.matches ? 'dark' : 'light';
            applyTheme(newTheme);
            updateThemeIcon(themeIcon, newTheme);
        }
    });
}

function updateThemeIcon(icon, theme) {
    if (!icon) return;
    icon.textContent = theme === 'dark' ? '☀️' : '🌙';
}

// ============================================
// Navigation
// ============================================

function initNavigation() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav__link');

    if (!navToggle || !navMenu) return;

    // Toggle mobile menu
    navToggle.addEventListener('click', () => {
        toggleClass(navToggle, 'active');
        toggleClass(navMenu, 'active');

        // Update ARIA attribute
        const isExpanded = navMenu.classList.contains('active');
        navToggle.setAttribute('aria-expanded', isExpanded);
    });

    // Close menu when clicking nav links
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
        }
    });

    // Handle sticky header on scroll
    let lastScroll = 0;
    const header = document.getElementById('header');

    window.addEventListener('scroll', throttle(() => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            header.style.boxShadow = 'var(--shadow-md)';
        } else {
            header.style.boxShadow = 'none';
        }

        lastScroll = currentScroll;
    }, 100));
}

// ============================================
// Scroll Animations
// ============================================

function initScrollAnimations() {
    if (prefersReducedMotion()) return;

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements
    const animatedElements = document.querySelectorAll(
        '.feature-card, .step, .pricing-card, .testimonial, .faq-item, .contact__detail'
    );

    animatedElements.forEach((el, index) => {
        el.classList.add('scroll-reveal');
        el.style.transitionDelay = `${index * 50}ms`;
        observer.observe(el);
    });
}

// ============================================
// Testimonials Slider
// ============================================

function initTestimonialsSlider() {
    const track = document.getElementById('testimonials-track');
    const prevBtn = document.getElementById('testimonials-prev');
    const nextBtn = document.getElementById('testimonials-next');

    if (!track || !prevBtn || !nextBtn) return;

    const testimonials = track.querySelectorAll('.testimonial');
    let currentIndex = 0;
    let autoPlayInterval;

    function updateSlider() {
        const offset = -currentIndex * 100;
        track.style.transform = `translateX(${offset}%)`;
    }

    function goToNext() {
        currentIndex = (currentIndex + 1) % testimonials.length;
        updateSlider();
    }

    function goToPrev() {
        currentIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
        updateSlider();
    }

    function startAutoPlay() {
        autoPlayInterval = setInterval(goToNext, 5000);
    }

    function stopAutoPlay() {
        clearInterval(autoPlayInterval);
    }

    // Event listeners
    nextBtn.addEventListener('click', () => {
        goToNext();
        stopAutoPlay();
        startAutoPlay();
    });

    prevBtn.addEventListener('click', () => {
        goToPrev();
        stopAutoPlay();
        startAutoPlay();
    });

    // Pause on hover
    track.addEventListener('mouseenter', stopAutoPlay);
    track.addEventListener('mouseleave', startAutoPlay);

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            goToPrev();
            stopAutoPlay();
            startAutoPlay();
        } else if (e.key === 'ArrowRight') {
            goToNext();
            stopAutoPlay();
            startAutoPlay();
        }
    });

    // Touch/swipe support
    let touchStartX = 0;
    let touchEndX = 0;

    track.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
        stopAutoPlay();
    });

    track.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
        startAutoPlay();
    });

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                goToNext();
            } else {
                goToPrev();
            }
        }
    }

    // Start auto-play
    startAutoPlay();
}

// ============================================
// FAQ Accordion
// ============================================

function initFAQAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-item__question');
        const answer = item.querySelector('.faq-item__answer');

        if (!question || !answer) return;

        question.addEventListener('click', () => {
            const isExpanded = question.getAttribute('aria-expanded') === 'true';

            // Toggle current item
            question.setAttribute('aria-expanded', !isExpanded);

            if (isExpanded) {
                answer.style.maxHeight = '0';
            } else {
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });

        // Keyboard support
        question.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                question.click();
            }
        });
    });
}

// ============================================
// Newsletter Form
// ============================================

function initNewsletterForm() {
    const form = document.getElementById('newsletter-form');
    const emailInput = document.getElementById('newsletter-email');
    const message = document.getElementById('newsletter-message');

    if (!form || !emailInput || !message) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const email = emailInput.value.trim();

        // Validate email
        if (!isValidEmail(email)) {
            showMessage(message, 'Please enter a valid email address.', 'error');
            return;
        }

        // Simulate API call
        try {
            // In production, replace with actual API call
            await simulateAPICall();

            showMessage(message, 'Thank you for subscribing! Check your inbox for confirmation.', 'success');
            form.reset();
        } catch (error) {
            showMessage(message, 'Something went wrong. Please try again later.', 'error');
        }
    });
}

// ============================================
// Contact Form
// ============================================

function initContactForm() {
    const form = document.getElementById('contact-form');
    const submitBtn = document.getElementById('contact-submit');
    const formMessage = document.getElementById('contact-form-message');

    if (!form || !submitBtn || !formMessage) return;

    const inputs = {
        name: document.getElementById('contact-name'),
        email: document.getElementById('contact-email'),
        company: document.getElementById('contact-company'),
        phone: document.getElementById('contact-phone'),
        teamSize: document.getElementById('contact-team-size'),
        message: document.getElementById('contact-message')
    };

    // Real-time validation on blur
    inputs.name?.addEventListener('blur', () => validateField(inputs.name, 'name'));
    inputs.email?.addEventListener('blur', () => validateField(inputs.email, 'email'));
    inputs.message?.addEventListener('blur', () => validateField(inputs.message, 'message'));

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Validate all required fields
        const isNameValid = validateField(inputs.name, 'name');
        const isEmailValid = validateField(inputs.email, 'email');
        const isMessageValid = validateField(inputs.message, 'message');

        if (!isNameValid || !isEmailValid || !isMessageValid) {
            showMessage(formMessage, 'Please fix the errors above.', 'error');
            return;
        }

        // Show loading state
        const btnText = submitBtn.querySelector('.btn__text');
        const btnLoader = submitBtn.querySelector('.btn__loader');
        btnText.style.display = 'none';
        btnLoader.style.display = 'inline';
        submitBtn.disabled = true;

        try {
            // Simulate API call
            await simulateAPICall(1500);

            showMessage(formMessage, 'Thank you for your message! We\'ll get back to you within 24 hours.', 'success');
            form.reset();
            clearErrors();
        } catch (error) {
            showMessage(formMessage, 'Something went wrong. Please try again later.', 'error');
        } finally {
            // Reset button state
            btnText.style.display = 'inline';
            btnLoader.style.display = 'none';
            submitBtn.disabled = false;
        }
    });
}

function validateField(input, type) {
    if (!input) return false;

    const value = input.value.trim();
    const errorElement = document.getElementById(`${input.id}-error`);

    let isValid = true;
    let errorMessage = '';

    if (type === 'name') {
        if (value.length === 0) {
            isValid = false;
            errorMessage = 'Name is required.';
        } else if (value.length < 2) {
            isValid = false;
            errorMessage = 'Name must be at least 2 characters.';
        }
    } else if (type === 'email') {
        if (value.length === 0) {
            isValid = false;
            errorMessage = 'Email is required.';
        } else if (!isValidEmail(value)) {
            isValid = false;
            errorMessage = 'Please enter a valid email address.';
        }
    } else if (type === 'message') {
        if (value.length === 0) {
            isValid = false;
            errorMessage = 'Message is required.';
        } else if (value.length < 10) {
            isValid = false;
            errorMessage = 'Message must be at least 10 characters.';
        }
    }

    if (isValid) {
        input.classList.remove('error');
        if (errorElement) errorElement.textContent = '';
    } else {
        input.classList.add('error');
        if (errorElement) errorElement.textContent = errorMessage;
    }

    return isValid;
}

function clearErrors() {
    const errorElements = document.querySelectorAll('.form__error');
    const inputElements = document.querySelectorAll('.form__input');

    errorElements.forEach(el => el.textContent = '');
    inputElements.forEach(el => el.classList.remove('error'));
}

// ============================================
// Smooth Scroll
// ============================================

function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');

            if (href === '#') return;

            e.preventDefault();
            smoothScrollTo(href);
        });
    });
}

// ============================================
// Helper Functions
// ============================================

function showMessage(element, text, type) {
    if (!element) return;

    element.textContent = text;
    element.className = `${element.className.split(' ')[0]} ${type}`;
    element.style.display = 'block';

    setTimeout(() => {
        element.style.display = 'none';
    }, 5000);
}

function simulateAPICall(delay = 1000) {
    return new Promise((resolve) => {
        setTimeout(resolve, delay);
    });
}
