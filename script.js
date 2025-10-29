// ==================== Animated Star Field ====================
function createStarField() {
    const starsContainer = document.getElementById('stars');
    const numberOfStars = 150;

    for (let i = 0; i < numberOfStars; i++) {
        const star = document.createElement('div');
        star.className = 'star';

        // Random position
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';

        // Random size
        const size = Math.random() * 3 + 1;
        star.style.width = size + 'px';
        star.style.height = size + 'px';

        // Random animation delay
        star.style.animationDelay = Math.random() * 3 + 's';

        // Random opacity
        star.style.opacity = Math.random() * 0.7 + 0.3;

        starsContainer.appendChild(star);
    }
}

// ==================== Mobile Navigation Toggle ====================
function initMobileNav() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');

            // Animate hamburger icon
            const spans = navToggle.querySelectorAll('span');
            spans[0].style.transform = navMenu.classList.contains('active')
                ? 'rotate(45deg) translateY(8px)'
                : 'none';
            spans[1].style.opacity = navMenu.classList.contains('active') ? '0' : '1';
            spans[2].style.transform = navMenu.classList.contains('active')
                ? 'rotate(-45deg) translateY(-8px)'
                : 'none';
        });

        // Close menu when clicking on a link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                const spans = navToggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            });
        });
    }
}

// ==================== Smooth Scrolling ====================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));

            if (target) {
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = target.offsetTop - navbarHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ==================== Navbar Scroll Effect ====================
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        // Add shadow when scrolled
        if (currentScroll > 50) {
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
            navbar.style.background = 'rgba(10, 14, 39, 0.95)';
        } else {
            navbar.style.boxShadow = 'none';
            navbar.style.background = 'rgba(10, 14, 39, 0.8)';
        }

        lastScroll = currentScroll;
    });
}

// ==================== Intersection Observer for Animations ====================
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe feature cards
    document.querySelectorAll('.feature-card').forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `all 0.6s ease-out ${index * 0.1}s`;
        observer.observe(card);
    });

    // Observe AR features
    document.querySelectorAll('.ar-feature').forEach((feature, index) => {
        feature.style.opacity = '0';
        feature.style.transform = 'translateY(30px)';
        feature.style.transition = `all 0.6s ease-out ${index * 0.2}s`;
        observer.observe(feature);
    });

    // Observe planning features
    document.querySelectorAll('.planning-feature').forEach((feature, index) => {
        feature.style.opacity = '0';
        feature.style.transform = 'translateX(-30px)';
        feature.style.transition = `all 0.6s ease-out ${index * 0.15}s`;
        observer.observe(feature);
    });
}

// ==================== Form Handling ====================
function initFormHandling() {
    const form = document.querySelector('.cta-form');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const emailInput = form.querySelector('input[type="email"]');
            const email = emailInput.value;

            // Basic email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (emailRegex.test(email)) {
                // Show success message
                showNotification('Thanks for joining! We\'ll be in touch soon.', 'success');
                emailInput.value = '';
            } else {
                // Show error message
                showNotification('Please enter a valid email address.', 'error');
            }
        });
    }
}

// ==================== Notification System ====================
function showNotification(message, type = 'success') {
    // Remove existing notification if any
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;

    // Styles
    Object.assign(notification.style, {
        position: 'fixed',
        top: '100px',
        right: '20px',
        padding: '1rem 1.5rem',
        borderRadius: '12px',
        background: type === 'success'
            ? 'linear-gradient(135deg, #10B981 0%, #06B6D4 100%)'
            : 'linear-gradient(135deg, #EF4444 0%, #DC2626 100%)',
        color: 'white',
        fontWeight: '600',
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
        zIndex: '10000',
        animation: 'slideInRight 0.3s ease-out',
        maxWidth: '400px'
    });

    document.body.appendChild(notification);

    // Auto remove after 4 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 4000);
}

// Add notification animations to CSS dynamically
function addNotificationStyles() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }

        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// ==================== Parallax Effect for Hero ====================
function initParallax() {
    const heroVisual = document.querySelector('.hero-visual');

    if (heroVisual) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * 0.3;
            heroVisual.style.transform = `translateY(${rate}px)`;
        });
    }
}

// ==================== Mouse Movement Effect ====================
function initMouseEffect() {
    const hero = document.querySelector('.hero');
    const mockupGlow = document.querySelector('.mockup-glow');

    if (hero && mockupGlow) {
        hero.addEventListener('mousemove', (e) => {
            const { clientX, clientY } = e;
            const { left, top, width, height } = hero.getBoundingClientRect();

            const x = (clientX - left) / width;
            const y = (clientY - top) / height;

            mockupGlow.style.transform = `translate(${x * 50 - 25}px, ${y * 50 - 25}px)`;
        });
    }
}

// ==================== Dynamic Stats Counter ====================
function initStatsCounter() {
    const stats = document.querySelectorAll('.stat-value');
    let animated = false;

    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animated) {
                animated = true;
                animateStats();
            }
        });
    }, observerOptions);

    if (stats.length > 0) {
        observer.observe(stats[0].parentElement);
    }

    function animateStats() {
        stats.forEach(stat => {
            const originalText = stat.textContent;

            // Only animate numeric values
            if (!isNaN(originalText)) {
                const targetValue = parseInt(originalText);
                let currentValue = 0;
                const increment = targetValue / 50;
                const duration = 2000;
                const stepTime = duration / 50;

                const counter = setInterval(() => {
                    currentValue += increment;
                    if (currentValue >= targetValue) {
                        stat.textContent = targetValue + '+';
                        clearInterval(counter);
                    } else {
                        stat.textContent = Math.floor(currentValue) + '+';
                    }
                }, stepTime);
            }
        });
    }
}

// ==================== Initialize Everything ====================
document.addEventListener('DOMContentLoaded', () => {
    createStarField();
    initMobileNav();
    initSmoothScroll();
    initNavbarScroll();
    initScrollAnimations();
    initFormHandling();
    initParallax();
    initMouseEffect();
    initStatsCounter();
    addNotificationStyles();

    // Add loading animation complete
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease-out';
        document.body.style.opacity = '1';
    }, 100);
});

// ==================== Performance Optimization ====================
// Debounce function for scroll events
function debounce(func, wait) {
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

// Optimize scroll listeners
window.addEventListener('scroll', debounce(() => {
    // Additional scroll-based animations can go here
}, 10));

// ==================== Easter Egg: Konami Code ====================
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);

    if (konamiCode.join('') === konamiSequence.join('')) {
        activateEasterEgg();
    }
});

function activateEasterEgg() {
    showNotification('🌟 Secret astronomy mode activated! The stars align in your favor.', 'success');

    // Add extra sparkle effect
    const stars = document.querySelectorAll('.star');
    stars.forEach(star => {
        star.style.animation = 'twinkle 0.5s infinite';
    });

    // Create shooting star
    createShootingStar();
}

function createShootingStar() {
    const shootingStar = document.createElement('div');
    Object.assign(shootingStar.style, {
        position: 'fixed',
        top: '10%',
        right: '0',
        width: '100px',
        height: '2px',
        background: 'linear-gradient(90deg, transparent, white, transparent)',
        boxShadow: '0 0 10px white',
        animation: 'shooting 2s ease-out',
        zIndex: '9999',
        pointerEvents: 'none'
    });

    const style = document.createElement('style');
    style.textContent = `
        @keyframes shooting {
            0% {
                transform: translateX(0) translateY(0) rotate(-45deg);
                opacity: 1;
            }
            100% {
                transform: translateX(-1000px) translateY(500px) rotate(-45deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    document.body.appendChild(shootingStar);

    setTimeout(() => {
        shootingStar.remove();
        style.remove();
    }, 2000);
}

// Log a message for curious developers
console.log(
    '%c✦ Asteria - Astrophotography Planning App ✦',
    'font-size: 20px; font-weight: bold; color: #8B5CF6; text-shadow: 2px 2px 4px rgba(0,0,0,0.5);'
);
console.log(
    '%cBuilt with precision and passion for the night sky 🌌',
    'font-size: 14px; color: #06B6D4;'
);
console.log(
    '%cTry the Konami code for a surprise! ↑↑↓↓←→←→BA',
    'font-size: 12px; color: #64748B; font-style: italic;'
);
