// Language Switcher
const langToggle = document.getElementById('lang-toggle');
let currentLang = localStorage.getItem('language') || 'en';

function switchLanguage(lang) {
    const arElements = document.querySelectorAll('[data-ar]');
    const enElements = document.querySelectorAll('[data-en]');

    if (lang === 'ar') {
        document.documentElement.setAttribute('dir', 'rtl');
        document.documentElement.setAttribute('lang', 'ar');
        arElements.forEach(el => {
            el.style.display = 'block';
            el.style.visibility = 'visible';
        });
        enElements.forEach(el => {
            el.style.display = 'none';
            el.style.visibility = 'hidden';
        });
        langToggle.textContent = 'English';
        currentLang = 'ar';
    } else {
        document.documentElement.setAttribute('dir', 'ltr');
        document.documentElement.setAttribute('lang', 'en');
        arElements.forEach(el => {
            el.style.display = 'none';
            el.style.visibility = 'hidden';
        });
        enElements.forEach(el => {
            el.style.display = 'block';
            el.style.visibility = 'visible';
        });
        langToggle.textContent = 'العربية';
        currentLang = 'en';
    }
    localStorage.setItem('language', lang);
}

langToggle.addEventListener('click', () => {
    switchLanguage(currentLang === 'en' ? 'ar' : 'en');
});

// Theme Toggle
const themeToggle = document.getElementById('theme-toggle');
let currentTheme = localStorage.getItem('theme') || 'light';

document.body.classList.add(currentTheme === 'light' ? 'light-mode' : 'dark-mode');

function toggleTheme() {
    if (document.body.classList.contains('light-mode')) {
        document.body.classList.remove('light-mode');
        document.body.classList.add('dark-mode');
        currentTheme = 'dark';
        themeToggle.textContent = '☀️';
    } else {
        document.body.classList.remove('dark-mode');
        document.body.classList.add('light-mode');
        currentTheme = 'light';
        themeToggle.textContent = '🌙';
    }
    localStorage.setItem('theme', currentTheme);
}

themeToggle.addEventListener('click', toggleTheme);

// Mobile Navigation
const navLinks = document.getElementById('nav-links');
const navbar = document.querySelector('.navbar');

function toggleMobileNav() {
    navLinks.classList.toggle('active');
}

// Add hamburger menu button for mobile
const hamburger = document.createElement('button');
hamburger.innerHTML = '☰';
hamburger.style.cssText = 'display:none; background:none; border:none; font-size:1.5rem; cursor:pointer;';
hamburger.onclick = toggleMobileNav;

// Add hamburger after logo on mobile
window.addEventListener('resize', () => {
    if (window.innerWidth <= 768) {
        if (!document.querySelector('.hamburger')) {
            const logo = document.querySelector('.logo');
            logo.appendChild(hamburger);
        }
    } else {
        navLinks.classList.remove('active');
        if (document.querySelector('.hamburger')) {
            hamburger.remove();
        }
    }
});

// Active Section Highlighting
const navItems = document.querySelectorAll('.nav-link');

function activateSection() {
    const scrollPosition = window.scrollY + 100;

    navItems.forEach(item => {
        const target = document.querySelector(item.getAttribute('href'));
        if (target && target.offsetTop <= scrollPosition && target.offsetTop + target.offsetHeight > scrollPosition) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

window.addEventListener('scroll', activateSection);
window.addEventListener('load', activateSection);

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Scroll Reveal Animation
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

document.querySelectorAll('.section-title, .card, .skill-card, .portfolio-card, .certificate-card').forEach(el => {
    observer.observe(el);
});

// Add animation classes
document.addEventListener('DOMContentLoaded', () => {
    document.body.classList.add('loaded');
});

// Scroll Progress Indicator
const progressBar = document.createElement('div');
progressBar.className = 'progress-bar';
const scrollProgress = document.createElement('div');
scrollProgress.className = 'scroll-progress';
scrollProgress.appendChild(progressBar);
document.body.appendChild(scrollProgress);

window.addEventListener('scroll', () => {
    const scrollPercentage = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
    progressBar.style.width = scrollPercentage + '%';
});

// Back to Top
const backToTop = document.querySelector('.back-to-top');

backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        backToTop.classList.add('show');
    } else {
        backToTop.classList.remove('show');
    }
    // Update progress bar position
    const scrollPercentage = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
    progressBar.style.width = scrollPercentage + '%';
});

// Portfolio Filtering
const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioCards = document.querySelectorAll('.portfolio-card');

filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const category = btn.dataset.category;

        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        portfolioCards.forEach(card => {
            if (category === 'all' || card.dataset.category === category) {
                card.style.display = 'block';
                card.classList.add('fade-in');
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// Image Modal
const modal = document.getElementById('image-modal');
const modalClose = document.getElementById('modal-close');
const modalImage = document.getElementById('modal-image');

function openModal(imageSrc) {
    modalImage.src = imageSrc;
    modal.classList.add('active');
    setTimeout(() => {
        modal.classList.add('show');
    }, 10);
}

function closeModal() {
    modal.classList.remove('show');
    setTimeout(() => {
        modal.classList.remove('active');
    }, 300);
}

modalClose.addEventListener('click', closeModal);

// Portfolio image click handlers
document.querySelectorAll('.card-image img').forEach(img => {
    img.addEventListener('click', () => {
        openModal(img.src);
    });
});

// Contact Form Validation
const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const inputs = this.querySelectorAll('input[required], textarea[required]');
    let isValid = true;

    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.style.borderColor = '#ff6b6b';
        } else {
            input.style.borderColor = '';
        }
    });

    const emailInput = this.querySelector('input[type="email"]');
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailInput && !emailPattern.test(emailInput.value.trim())) {
        isValid = false;
        emailInput.style.borderColor = '#ff6b6b';
    }

    if (isValid) {
        // Show success message (would normally send to server)
        const successMsg = document.createElement('div');
        successMsg.innerHTML = '<p>Message sent successfully! Thank you for reaching out.</p>';
        successMsg.style.cssText = 'color: #4caf50; text-align: center; margin-top: 1rem;';
        this.appendChild(successMsg);

        // Reset form after 3 seconds
        setTimeout(() => {
            this.reset();
            successMsg.remove();
        }, 3000);
    } else {
        // Show error message
        const errorMsg = document.createElement('div');
        errorMsg.innerHTML = '<p>Please fill in all required fields correctly.</p>';
        errorMsg.style.cssText = 'color: #ff6b6b; text-align: center; margin-top: 1rem;';
        this.appendChild(errorMsg);

        setTimeout(() => errorMsg.remove(), 3000);
    }
});

// Add animation styles dynamically
const style = document.createElement('style');
style.textContent = `
.animate-in {
    animation: fadeInUp 0.6s ease-out forwards;
}

@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(30px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.fade-in {
    animation: fadeIn 0.5s ease-in forwards;
}

@keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
}
`;
document.head.appendChild(style);

// Initialize language on load
switchLanguage(currentLang);

// Add AR-EN attributes to elements
function addBilingualAttributes() {
    document.querySelectorAll('[data-ar], [data-en]').forEach(el => {
        if (!el.dataset.ar) {
            el.dataset.ar = el.textContent.trim();
        }
        if (!el.dataset.en) {
            el.dataset.en = el.textContent.trim();
        }
    });
}

addBilingualAttributes();

// Update text content based on language
switchLanguage(currentLang);

// Add hover effects for interactive elements
const interactiveElements = document.querySelectorAll('button, a, .card');
interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
        el.style.transform = 'translateY(-2px)';
    });
    el.addEventListener('mouseleave', () => {
        el.style.transform = 'translateY(0)';
    });
});

// Add smooth transitions for all elements
const transitionStyle = document.createElement('style');
transitionStyle.textContent = `
* {
    transition: all 0.3s ease;
}
`;
document.head.appendChild(transitionStyle);