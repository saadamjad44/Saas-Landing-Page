// Utility Functions

/**
 * Debounce function to limit function execution rate
 */
export function debounce(func, wait = 300) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Throttle function to limit function execution frequency
 */
export function throttle(func, limit = 300) {
    let inThrottle;
    return function executedFunction(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

/**
 * Check if user prefers reduced motion
 */
export function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Check if user prefers dark color scheme
 */
export function prefersDarkMode() {
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

/**
 * Validate email format
 */
export function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Validate phone number (basic validation)
 */
export function isValidPhone(phone) {
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    return phone.length >= 10 && phoneRegex.test(phone);
}

/**
 * Smooth scroll to element with offset for fixed header
 */
export function smoothScrollTo(target, offset = 0) {
    const element = typeof target === 'string' ? document.querySelector(target) : target;
    if (!element) return;

    const headerHeight = document.querySelector('.header')?.offsetHeight || 0;
    const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
    const offsetPosition = elementPosition - headerHeight - offset;

    window.scrollTo({
        top: offsetPosition,
        behavior: prefersReducedMotion() ? 'auto' : 'smooth'
    });
}

/**
 * Get stored theme preference
 */
export function getStoredTheme() {
    return localStorage.getItem('theme');
}

/**
 * Set theme preference
 */
export function setStoredTheme(theme) {
    localStorage.setItem('theme', theme);
}

/**
 * Apply theme to document
 */
export function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
}

/**
 * Get initial theme based on preference and stored value
 */
export function getInitialTheme() {
    const storedTheme = getStoredTheme();
    if (storedTheme) {
        return storedTheme;
    }
    return prefersDarkMode() ? 'dark' : 'light';
}

/**
 * Show element with animation
 */
export function showElement(element, display = 'block') {
    element.style.display = display;
    setTimeout(() => {
        element.style.opacity = '1';
    }, 10);
}

/**
 * Hide element with animation
 */
export function hideElement(element) {
    element.style.opacity = '0';
    setTimeout(() => {
        element.style.display = 'none';
    }, 300);
}

/**
 * Add class with optional delay
 */
export function addClass(element, className, delay = 0) {
    if (delay > 0) {
        setTimeout(() => element.classList.add(className), delay);
    } else {
        element.classList.add(className);
    }
}

/**
 * Remove class with optional delay
 */
export function removeClass(element, className, delay = 0) {
    if (delay > 0) {
        setTimeout(() => element.classList.remove(className), delay);
    } else {
        element.classList.remove(className);
    }
}

/**
 * Toggle class
 */
export function toggleClass(element, className) {
    element.classList.toggle(className);
}
