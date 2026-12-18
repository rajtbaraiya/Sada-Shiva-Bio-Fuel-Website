/**
 * GreenFuel Solutions - Main Script
 * Handles Scroll Animations, Sticky Header, and Mobile Menu
 */

document.addEventListener('DOMContentLoaded', () => {

    // --- Sticky Header ---
    const header = document.getElementById('header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- Mobile Menu ---
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    mobileToggle.addEventListener('click', () => {
        navMenu.classList.toggle('open');
        const icon = mobileToggle.querySelector('i');
        if (navMenu.classList.contains('open')) {
            icon.setAttribute('data-lucide', 'x');
        } else {
            icon.setAttribute('data-lucide', 'menu');
        }
        lucide.createIcons();
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('open');
            mobileToggle.querySelector('i').setAttribute('data-lucide', 'menu');
            lucide.createIcons();
        });
    });

    // --- Active Link on Scroll ---
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
        const scrollY = window.pageYOffset;

        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 100;
            const sectionId = current.getAttribute('id');

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                document.querySelector('.nav-link[href*=' + sectionId + ']')?.classList.add('active');
            } else {
                document.querySelector('.nav-link[href*=' + sectionId + ']')?.classList.remove('active');
            }
        });
    });

    // --- Scroll Reveal Animations ---
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

    const revealOnScroll = () => {
        const triggerBottom = window.innerHeight * 0.85;

        revealElements.forEach(el => {
            const elTop = el.getBoundingClientRect().top;

            if (elTop < triggerBottom) {
                el.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Initial check

    // --- Stats Counter Animation (Simple version) ---
    const stats = document.querySelectorAll('.stat-item h3');
    let animatedStats = false;

    const animateStats = () => {
        if (animatedStats) return;

        const tradingSection = document.getElementById('trading');
        if (!tradingSection) return;

        const rect = tradingSection.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
            stats.forEach(stat => {
                const target = parseInt(stat.innerText);
                let current = 0;
                const increment = target / 50;
                const updateCount = () => {
                    if (current < target) {
                        current += increment;
                        stat.innerText = Math.ceil(current) + (stat.innerText.includes('+') ? '+' : '');
                        setTimeout(updateCount, 20);
                    } else {
                        stat.innerText = target + (stat.innerText.includes('+') ? '+' : '');
                    }
                };
                // Pre-extract '+' or other chars
                const suffix = stat.innerText.replace(/[0-9]/g, '');
                stat.innerText = '0' + suffix;
                updateCount();
            });
            animatedStats = true;
        }
    };

    window.addEventListener('scroll', animateStats);

});
