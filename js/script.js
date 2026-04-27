/* =========================================================================
   CineAR - Global JavaScript
   ========================================================================= */

document.addEventListener('DOMContentLoaded', () => {

    /* --- 1. Theme Toggling Logic --- */
    const themeToggleBtn = document.getElementById('theme-toggle');
    const rootHtml = document.documentElement;
    
    // Check local storage for theme
    const storedTheme = localStorage.getItem('theme');
    
    // Use stored theme or default to 'dark'
    if (storedTheme === 'light') {
        rootHtml.setAttribute('data-theme', 'light');
        themeToggleBtn.innerHTML = '🌙'; // Icon for changing back to dark
    } else {
        rootHtml.setAttribute('data-theme', 'dark');
        themeToggleBtn.innerHTML = '☀️'; // Icon for changing to light
    }

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = rootHtml.getAttribute('data-theme');
        if (currentTheme === 'dark') {
            rootHtml.setAttribute('data-theme', 'light');
            localStorage.setItem('theme', 'light');
            themeToggleBtn.innerHTML = '🌙';
        } else {
            rootHtml.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            themeToggleBtn.innerHTML = '☀️';
        }
    });

    /* --- 2. Mobile Navigation Logic --- */
    const hamburgerBtn = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');

    if(hamburgerBtn) {
        hamburgerBtn.addEventListener('click', () => {
            navLinks.classList.toggle('nav-active');
        });
    }

    /* --- 3. Scroll Reveal Animations --- */
    const fadeUpElements = document.querySelectorAll('.fade-up');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const intersectionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Optional: Stop observing once revealed
            }
        });
    }, observerOptions);

    fadeUpElements.forEach(el => {
        intersectionObserver.observe(el);
    });

    /* --- 4. Highlighting Active Navigation Link --- */
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navAnchors = document.querySelectorAll('.nav-links a');
    
    navAnchors.forEach(a => {
        const href = a.getAttribute('href');
        if (href === currentPage) {
            a.classList.add('active');
        }
    });
});
