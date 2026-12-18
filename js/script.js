/* ============================================================
   Bilingual (Arabic / English) portfolio script
   - Full text translation via data-i18n / data-i18n-placeholder
   - RTL / LTR direction handling
   - Language + theme persistence (localStorage)
   - Mobile nav, smooth scroll, active section, scroll reveal,
     scroll progress, back-to-top, portfolio filtering, modal,
     contact-form validation
   ============================================================ */

/* ---------- 1. Internationalization ---------- */
const i18n = {
    en: {
        'nav.home': 'Home', 'nav.about': 'About Me', 'nav.skills': 'Skills',
        'nav.experience': 'Experience', 'nav.portfolio': 'Portfolio',
        'nav.certificates': 'Certificates', 'nav.contact': 'Contact',
        'name': 'Araksi Krikor Abraham',
        'hero.hello': "Hello, I'm",
        'hero.title': 'English-Arabic Translator & Administrative / Media Specialist',
        'hero.desc': 'Passionate about knowledge, creativity, and professional excellence. Combining language expertise, administrative skills, and media creativity to deliver meaningful results.',
        'btn.explore': 'Explore My Work', 'btn.contact': 'Contact Me',
        'sec.expertise': 'My Areas of Expertise',
        'exp.trans.title': 'Translation', 'exp.trans.desc': 'English – Arabic Translation',
        'exp.admin.title': 'Administration', 'exp.admin.desc': 'Administrative and office support',
        'exp.media.title': 'Media & Content', 'exp.media.desc': 'Media production and video editing',
        'exp.arts.title': 'Fine Arts', 'exp.arts.desc': 'Charcoal Drawing and Oil Painting',
        'sec.about': 'About Me',
        'about.bio1': 'I am Araksi Krikor Abraham, a graduate of the English-Arabic Translation Department at the College of Arts, Al-Mustansiriya University.',
        'about.bio2': 'With over 7 years and 2 months of professional experience, my career has covered translation, administration, secretarial work, official correspondence, hall bookings, accounting, answering calls, and organizing halls and events.',
        'about.bio3': 'I am passionate about combining knowledge, organization, and creativity to deliver high-quality work. I continuously develop my professional and creative abilities through specialized training and lifelong learning.',
        'sec.skills': 'My Technical Skills', 'sec.skillsSub': 'Knowledge and expertise I possess',
        'cat.office': 'Office Productivity', 'cat.video': 'Video Editing & Design', 'cat.arts': 'Fine Arts',
        'sk.charcoal': 'Charcoal Drawing', 'sk.oil': 'Oil Painting',
        'sec.experience': 'My Professional Journey',
        'exp.title': '7 Years and 2 Months Professional Experience',
        'exp.desc': 'Translation, Administration, Secretarial Work, Official Correspondence, Hall Bookings, Accounting, Call Answering, Event Organization',
        'sec.portfolio': 'My Portfolio',
        'flt.all': 'All', 'flt.translation': 'Translation', 'flt.administration': 'Administration',
        'flt.media': 'Media & Content', 'flt.arts': 'Fine Arts',
        'proj.trans.title': 'Translation Project 1', 'proj.trans.desc': 'English to Arabic translation work',
        'proj.admin.title': 'Administrative Project 1', 'proj.admin.desc': 'Administrative and office support',
        'proj.media.title': 'Media Project 1', 'proj.media.desc': 'Video production and editing',
        'proj.arts.title': 'Art Project 1', 'proj.arts.desc': 'Charcoal drawing and oil painting',
        'btn.view': 'View Project',
        'sec.certs': 'Training & Professional Development',
        'cert1.title': 'Youth Leadership Training', 'cert1.desc': 'ESA - AGBU, Lebanon',
        'cert2.title': 'Journalism & Media Course', 'cert2.desc': 'Preparatory course in journalism',
        'cert3.title': 'Comprehensive Media Course No.57', 'cert3.desc': 'Al-Shams Training Institute',
        'sec.contact': 'Get In Touch',
        'contact.intro': 'Have a project, collaboration opportunity, or professional inquiry? Feel free to contact me.',
        'lbl.email': 'Email', 'lbl.phone': 'Phone', 'btn.whatsapp': 'WhatsApp',
        'ph.name': 'Full Name', 'ph.email': 'Email Address', 'ph.subject': 'Subject', 'ph.message': 'Message',
        'btn.send': 'Send Message',
        'footer.role': 'English-Arabic Translator & Administrative / Media Specialist',
        'footer.copyright': '© Araksi Krikor Abraham. All Rights Reserved.',
        'title': 'Araksi Krikor Abraham - Portfolio',
    },
    ar: {
        'nav.home': 'الرئيسية', 'nav.about': 'عني', 'nav.skills': 'المهارات',
        'nav.experience': 'الخبرة', 'nav.portfolio': 'أعمالي',
        'nav.certificates': 'الشهادات', 'nav.contact': 'تواصل',
        'name': 'Araksi Krikor Abraham',
        'hero.hello': 'أهلاً، أنا',
        'hero.title': 'مُترجمة إنجليزية-عربية ومتخصّصة إدارية / إعلامية',
        'hero.desc': 'شغوفة بالمعرفة والإبداع والتميّز المهني. أُدمج بين الخبرة اللغوية والمهارات الإدارية والإبداع الإعلامي لتقديم نتائج ذات معنى.',
        'btn.explore': 'تصفّح أعمالي', 'btn.contact': 'تواصل معي',
        'sec.expertise': 'مجالات احترافي',
        'exp.trans.title': 'الترجمة', 'exp.trans.desc': 'ترجمة إنجليزية - عربية',
        'exp.admin.title': 'الإدارة', 'exp.admin.desc': 'دعم إداري ومكتب',
        'exp.media.title': 'إعلام ومحتوى', 'exp.media.desc': 'إنتاج إعلامي ومونتاج فيديو',
        'exp.arts.title': 'الفنون', 'exp.arts.desc': 'رسم بالفحم ولوحة بالزيت',
        'sec.about': 'عني',
        'about.bio1': 'أنا Araksi Krikor Abraham، خريجة قسم الترجمة الإنجليزية-العربية في كلية الآداب، جامعة المستنصرية.',
        'about.bio2': 'بخبرة مهنية تتجاوز 7 سنوات و2 شهرًا، شملت مسيرتي الترجمة والإدارة والأعمال السكرتارية والمراسلات الرسمية وحجوزات القاعات والمحاسبة واستقبال المكالمات وتنظيم القاعات والفعاليات.',
        'about.bio3': 'أنا شغوفة بدمج المعرفة والتنظيم والإبداع لتقديم عمل عالي الجودة. وأطوّر مهاراتي المهنية والإبداعية باستمرار من خلال تدريب متخصص وتعلّم مستمر.',
        'sec.skills': 'مهاراتي التقنية', 'sec.skillsSub': 'المعرفة والخبرات التي أمتلكها',
        'cat.office': 'إنتاجية المكتب', 'cat.video': 'تحرير الفيديو والتصميم', 'cat.arts': 'الفنون',
        'sk.charcoal': 'رسم بالفحم', 'sk.oil': 'لوحة بالزيت',
        'sec.experience': 'مسيرتي المهنية',
        'exp.title': 'خبرة مهنية 7 سنوات و2 شهرًا',
        'exp.desc': 'الترجمة، الإدارة، الأعمال السكرتارية، المراسلات الرسمية، حجوزات القاعات، المحاسبة، استقبال المكالمات، تنظيم الفعاليات',
        'sec.portfolio': 'أعمالي',
        'flt.all': 'الكل', 'flt.translation': 'الترجمة', 'flt.administration': 'الإدارة',
        'flt.media': 'إعلام ومحتوى', 'flt.arts': 'الفنون',
        'proj.trans.title': 'مشروع ترجمة 1', 'proj.trans.desc': 'عمل ترجمة من الإنجليزية إلى العربية',
        'proj.admin.title': 'مشروع إداري 1', 'proj.admin.desc': 'دعم إداري ومكتب',
        'proj.media.title': 'مشروع إعلامي 1', 'proj.media.desc': 'إنتاج ومونتاج فيديو',
        'proj.arts.title': 'مشروع فني 1', 'proj.arts.desc': 'رسم بالفحم ولوحة بالزيت',
        'btn.view': 'عرض المشروع',
        'sec.certs': 'تدريب وتطوير مهني',
        'cert1.title': 'تدريب على القيادة الشبابية', 'cert1.desc': 'ESA - AGBU، لبنان',
        'cert2.title': 'دورة في الصحافة والإعلام', 'cert2.desc': 'دورة تمهيدية في الصحافة',
        'cert3.title': 'دورة إعلام شاملة رقم 57', 'cert3.desc': 'معهد الشمس للتدريب',
        'sec.contact': 'تواصلي معي',
        'contact.intro': 'لديك مشروع أو فرصة تعاون أو استفسار مهني؟ لا تتردّد في التواصل معي.',
        'lbl.email': 'البريد', 'lbl.phone': 'الهاتف', 'btn.whatsapp': 'واتساب',
        'ph.name': 'الاسم الكامل', 'ph.email': 'البريد الإلكتروني', 'ph.subject': 'الموضوع', 'ph.message': 'الرسالة',
        'btn.send': 'إرسال الرسالة',
        'footer.role': 'مُترجمة إنجليزية-عربية ومتخصّصة إدارية / إعلامية',
        'footer.copyright': '© Araksi Krikor Abraham. جميع الحقوق محفوظة.',
        'title': 'Araksi Krikor Abraham - معرض الأعمال',
    }
};

const langToggle = document.getElementById('lang-toggle');
let currentLang = localStorage.getItem('language') || 'en';

function setLanguage(lang) {
    currentLang = lang;
    const dict = i18n[lang] || i18n.en;
    const rtl = lang === 'ar';

    document.documentElement.setAttribute('dir', rtl ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', lang);
    document.title = dict.title;

    // Text content
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key] !== undefined) el.textContent = dict[key];
    });
    // Form / input placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (dict[key] !== undefined) el.setAttribute('placeholder', dict[key]);
    });
    // The toggle button shows the OTHER language (what you can switch to)
    langToggle.textContent = rtl ? 'English' : 'العربية';
    localStorage.setItem('language', lang);
}

langToggle.addEventListener('click', () => setLanguage(currentLang === 'en' ? 'ar' : 'en'));

/* ---------- 2. Theme Toggle ---------- */
const themeToggle = document.getElementById('theme-toggle');
let currentTheme = localStorage.getItem('theme') || 'light';

function applyTheme(theme) {
    currentTheme = theme;
    const dark = theme === 'dark';
    document.body.classList.toggle('dark-mode', dark);
    themeToggle.textContent = dark ? '☀️' : '🌙';
    localStorage.setItem('theme', theme);
}
themeToggle.addEventListener('click', () => applyTheme(currentTheme === 'light' ? 'dark' : 'light'));

/* ---------- 3. Mobile Navigation ---------- */
const navLinks = document.getElementById('nav-links');
function toggleMobileNav() { navLinks.classList.toggle('active'); }
const hamburger = document.createElement('button');
hamburger.className = 'hamburger';
hamburger.innerHTML = '&#9776;';
hamburger.style.cssText = 'display:none; background:none; border:none; font-size:1.5rem; cursor:pointer;';
hamburger.onclick = toggleMobileNav;
function handleNavResize() {
    if (window.innerWidth <= 768) {
        if (!document.querySelector('.hamburger')) document.querySelector('.logo').appendChild(hamburger);
        hamburger.style.display = 'block';
    } else {
        navLinks.classList.remove('active');
        const h = document.querySelector('.hamburger');
        if (h) h.remove();
    }
}
window.addEventListener('resize', handleNavResize);
handleNavResize();

/* ---------- 4. Active Section Highlighting ---------- */
const navItems = document.querySelectorAll('.nav-link');
function activateSection() {
    const pos = window.scrollY + 120;
    navItems.forEach(item => {
        const target = document.querySelector(item.getAttribute('href'));
        if (target && target.offsetTop <= pos && target.offsetTop + target.offsetHeight > pos) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}
window.addEventListener('scroll', activateSection);

/* ---------- 5. Smooth Scroll ---------- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
    });
});

/* ---------- 6. Scroll Reveal (IntersectionObserver) ---------- */
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('animate-in'); });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
document.querySelectorAll('.section-title, .expertise-card, .skill-category, .portfolio-card, .certificate-card, .timeline-content').forEach(el => observer.observe(el));

/* ---------- 7. Scroll Progress Indicator ---------- */
const progressBar = document.createElement('div');
progressBar.className = 'progress-bar';
const scrollProgress = document.createElement('div');
scrollProgress.className = 'scroll-progress';
scrollProgress.appendChild(progressBar);
document.body.appendChild(scrollProgress);
window.addEventListener('scroll', () => {
    const pct = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
    progressBar.style.width = pct + '%';
});

/* ---------- 8. Back to Top ---------- */
const backToTop = document.querySelector('.back-to-top');
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
window.addEventListener('scroll', () => {
    backToTop.classList.toggle('show', window.scrollY > 500);
});

/* ---------- 9. Portfolio Filtering ---------- */
const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioCards = document.querySelectorAll('.portfolio-card');
filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const category = btn.dataset.category;
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        portfolioCards.forEach(card => {
            card.style.display = (category === 'all' || card.dataset.category === category) ? 'block' : 'none';
        });
    });
});

/* ---------- 10. Image Preview Modal ---------- */
const modal = document.getElementById('image-modal');
const modalClose = document.getElementById('modal-close');
const modalImage = document.getElementById('modal-image');
function openModal(src) { modalImage.src = src; modal.classList.add('active'); }
function closeModalFn() { modal.classList.remove('active'); }
modalClose.addEventListener('click', closeModalFn);
modal.addEventListener('click', (e) => { if (e.target === modal) closeModalFn(); });
document.querySelectorAll('.card-image img').forEach(img => {
    img.addEventListener('click', () => openModal(img.src));
});
document.querySelectorAll('.card-btn').forEach(btn => {
    const card = btn.closest('.portfolio-card');
    if (card) {
        const img = card.querySelector('.card-image img');
        if (img) btn.addEventListener('click', () => openModal(img.src));
    }
});

/* ---------- 11. Contact Form Validation ---------- */
const contactForm = document.getElementById('contact-form');
contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const inputs = this.querySelectorAll('input[required], textarea[required]');
    let valid = true;
    inputs.forEach(input => {
        input.style.borderColor = '';
        if (!input.value.trim()) { input.style.borderColor = '#ff6b6b'; valid = false; }
    });
    const emailInput = this.querySelector('input[type="email"]');
    if (emailInput && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim())) {
        emailInput.style.borderColor = '#ff6b6b'; valid = false;
    }
    let msg = this.querySelector('.form-msg');
    if (msg) msg.remove();
    msg = document.createElement('div');
    msg.className = 'form-msg';
    msg.style.cssText = valid
        ? 'color:#2e9e5b; text-align:center; margin-top:1rem; font-weight:500;'
        : 'color:#e05c5c; text-align:center; margin-top:1rem; font-weight:500;';
    // Honest message: no backend, so we point to the real contact methods
    msg.textContent = valid
        ? (currentLang === 'ar'
            ? 'شكرًا على رسالتك. هذا الموقع واجهة أمامية فقط ولا يُرسَل البريد تلقائيًا — يُرجى مراسلتي مباشرة على البريد أو الهاتف.'
            : 'Thank you for your message. This site is frontend-only, so it does not send email automatically — please reach me directly by email or phone.')
        : (currentLang === 'ar'
            ? 'يرجى تعبئة جميع الحقول المطلوبة بشكل صحيح.'
            : 'Please fill in all required fields correctly.');
    this.appendChild(msg);
    if (valid) { this.reset(); setTimeout(() => msg.remove(), 6000); }
});

/* ---------- 12. Animation keyframes (injected once) ---------- */
const animStyle = document.createElement('style');
animStyle.textContent = `
.animate-in { animation: fadeInUp 0.6s ease-out forwards; }
@keyframes fadeInUp {
    from { opacity: 0; transform: translateY(30px); }
    to { opacity: 1; transform: translateY(0); }
}
.form-msg { animation: fadeInUp .4s ease-out; }
`;
document.head.appendChild(animStyle);

/* ---------- 13. Init ---------- */
applyTheme(currentTheme);
setLanguage(currentLang);
