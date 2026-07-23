// Mobile Navigation Toggle Logic
const menuBtn = document.getElementById('menu-btn');
const menuIcon = document.getElementById('menu-icon');
const mobileMenu = document.getElementById('mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-link');

menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
    
    // Toggle hamburger vs close icon
    if (mobileMenu.classList.contains('hidden')) {
        menuIcon.classList.remove('fa-xmark');
        menuIcon.classList.add('fa-bars-staggered');
    } else {
        menuIcon.classList.remove('fa-bars-staggered');
        menuIcon.classList.add('fa-xmark');
    }
});

// Close mobile menu when clicking a link
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        menuIcon.classList.remove('fa-xmark');
        menuIcon.classList.add('fa-bars-staggered');
    });
});

// Navigation bar glassmorphism adjustment on scroll
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 20) {
        navbar.classList.add('shadow-sm');
    } else {
        navbar.classList.remove('shadow-sm');
    }
});

// Dynamic year in footer
const footerText = document.getElementById('footer-text');
const currentYear = new Date().getFullYear();
footerText.innerHTML = `&copy; ${currentYear} A. S. M. Ahsanul Kibria. Built with HTML, JS & Tailwind CSS.`;