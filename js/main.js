/**
 * Main JS - 06 Hotel Template
 * Sumaq Code Studio
 *
 * Interacciones generales: configuración, navegación, buscador de
 * disponibilidad, fechas, botones flotantes y animaciones de entrada.
 */

document.addEventListener('DOMContentLoaded', initApp);

function initApp() {
    loadConfig();
    initMobileMenu();
    initHeaderScroll();
    initActiveNav();
    initWhatsAppLinks();
    initBookingForm();
    initDatePickers();
    initFloatingButtons();
    initReveal();
    updateFooterYear();
}

/* ---------- Utilidades ---------- */
function getConfigValue(path) {
    const config = window.siteConfig;
    if (!config) return null;
    return path.split('.').reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : null), config);
}

function buildWhatsAppUrl(message) {
    const config = window.siteConfig;
    const number = (config && config.whatsapp ? config.whatsapp : '').replace(/\D/g, '');
    return 'https://wa.me/' + number + '?text=' + encodeURIComponent(message || '');
}

function formatDate(isoDate) {
    if (!isoDate) return '';
    const parts = isoDate.split('-').map(Number);
    const date = new Date(parts[0], parts[1] - 1, parts[2]);
    return new Intl.DateTimeFormat('es-PE', {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
        year: 'numeric'
    }).format(date);
}

function todayISO() {
    const now = new Date();
    return [
        now.getFullYear(),
        String(now.getMonth() + 1).padStart(2, '0'),
        String(now.getDate()).padStart(2, '0')
    ].join('-');
}

function addDaysISO(isoDate, days) {
    const parts = isoDate.split('-').map(Number);
    const date = new Date(parts[0], parts[1] - 1, parts[2]);
    date.setDate(date.getDate() + days);
    return [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, '0'),
        String(date.getDate()).padStart(2, '0')
    ].join('-');
}

/* ---------- Configuración ---------- */
function loadConfig() {
    const config = window.siteConfig;
    if (!config) return;

    document.querySelectorAll('[data-config]').forEach(el => {
        const value = getConfigValue(el.getAttribute('data-config'));
        if (value !== null && typeof value !== 'object') el.textContent = value;
    });

    document.querySelectorAll('[data-config-html]').forEach(el => {
        const value = getConfigValue(el.getAttribute('data-config-html'));
        if (value) el.innerHTML = value;
    });

    document.querySelectorAll('[data-phone-link]').forEach(el => {
        if (config.phone) el.href = 'tel:+' + config.phone.replace(/\D/g, '');
    });

    document.querySelectorAll('[data-email-link]').forEach(el => {
        if (config.email) el.href = 'mailto:' + config.email;
    });

    renderSocialLinks();
    renderSchedule();
    renderMap();

    const mapLink = document.getElementById('map-link');
    if (mapLink && config.mapLink) mapLink.href = config.mapLink;
}

function renderSocialLinks() {
    const config = window.siteConfig;
    const containers = [
        document.getElementById('topbar-social'),
        document.getElementById('footer-social')
    ];
    const labels = {
        facebook: 'Facebook',
        instagram: 'Instagram',
        tiktok: 'TikTok',
        tripadvisor: 'Tripadvisor',
        whatsapp: 'WhatsApp'
    };

    if (!config || !config.social) return;

    const markup = Object.entries(config.social)
        .filter(([, url]) => Boolean(url))
        .map(([key, url]) => (
            '<a href="' + url + '" target="_blank" rel="noopener" aria-label="' +
            (labels[key] || key) + '">' + window.getIcon(key) + '</a>'
        ))
        .join('');

    containers.forEach(container => {
        if (container) container.innerHTML = markup;
    });
}

function renderSchedule() {
    const list = document.getElementById('schedule-list');
    const config = window.siteConfig;
    if (!list || !config || !config.schedule) return;

    list.innerHTML = config.schedule.map(item => (
        '<li><span>' + item[0] + '</span><span>' + item[1] + '</span></li>'
    )).join('');
}

function renderMap() {
    const wrap = document.getElementById('map-wrap');
    const config = window.siteConfig;
    if (!wrap || !config || !config.mapEmbedUrl) return;

    wrap.innerHTML = '<iframe src="' + config.mapEmbedUrl + '" title="Ubicación de ' +
        (config.businessName || 'el hotel') + ' en el mapa" loading="lazy" ' +
        'referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>';
}

function updateFooterYear() {
    const yearEl = document.getElementById('current-year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
}

/* ---------- Navegación ---------- */
function initMobileMenu() {
    const toggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.main-nav');
    if (!toggle || !nav) return;

    const closeMenu = () => {
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Abrir menú');
        nav.classList.remove('active');
        document.body.classList.remove('no-scroll');
    };

    toggle.addEventListener('click', () => {
        const isOpen = toggle.getAttribute('aria-expanded') === 'true';
        if (isOpen) {
            closeMenu();
        } else {
            toggle.setAttribute('aria-expanded', 'true');
            toggle.setAttribute('aria-label', 'Cerrar menú');
            nav.classList.add('active');
            document.body.classList.add('no-scroll');
        }
    });

    nav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') closeMenu();
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 980) closeMenu();
    });
}

function initHeaderScroll() {
    const header = document.querySelector('.site-header');
    const backToTop = document.getElementById('back-to-top');
    if (!header) return;

    let ticking = false;

    const onScroll = () => {
        const y = window.scrollY;
        header.classList.toggle('is-scrolled', y > 12);
        if (backToTop) backToTop.classList.toggle('is-visible', y > 600);
        updateActiveNav();
        ticking = false;
    };

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(onScroll);
            ticking = true;
        }
    }, { passive: true });

    onScroll();
}

function initActiveNav() {
    updateActiveNav();
}

function updateActiveNav() {
    const links = document.querySelectorAll('.main-nav a[href^="#"]:not(.nav-cta)');
    if (!links.length) return;

    const sections = Array.from(document.querySelectorAll('main section[id]'));
    const offset = window.scrollY + 150;
    let current = 'inicio';

    if (window.scrollY > 260) {
        sections.forEach(section => {
            const top = section.getBoundingClientRect().top + window.scrollY;
            if (top <= offset) current = section.id;
        });
    }

    links.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
}

/* ---------- WhatsApp ---------- */
function initWhatsAppLinks() {
    const config = window.siteConfig;
    if (!config) return;

    document.querySelectorAll('[data-whatsapp]').forEach(el => {
        if (el.classList.contains('btn-buy-ws')) return;
        const custom = el.getAttribute('data-wa-message');
        const type = el.getAttribute('data-whatsapp');
        const message = custom || (config.messages && config.messages[type]) || config.messages.general;
        el.setAttribute('href', buildWhatsAppUrl(message));
        el.setAttribute('target', '_blank');
        el.setAttribute('rel', 'noopener');
    });

    document.addEventListener('click', event => {
        const trigger = event.target.closest('[data-whatsapp]');
        if (!trigger || trigger.classList.contains('btn-buy-ws')) return;
        event.preventDefault();
        const custom = trigger.getAttribute('data-wa-message');
        const type = trigger.getAttribute('data-whatsapp');
        const message = custom || (config.messages && config.messages[type]) || config.messages.general;
        window.open(buildWhatsAppUrl(message), '_blank', 'noopener');
    });

    const floatButton = document.getElementById('whatsapp-float');
    if (floatButton) {
        floatButton.setAttribute('data-whatsapp', 'general');
        floatButton.innerHTML = window.getIcon('whatsapp');
        floatButton.setAttribute('href', buildWhatsAppUrl(config.messages.general));
    }
}

/* ---------- Buscador de disponibilidad ---------- */
function initBookingForm() {
    const form = document.getElementById('booking-form');
    const config = window.siteConfig;
    if (!form || !config) return;

    const roomSelect = document.getElementById('booking-room');
    if (roomSelect && config.products) {
        config.products.forEach(product => {
            const option = document.createElement('option');
            option.value = product.name;
            option.textContent = product.name + ' · ' + config.currency + ' ' + product.price;
            roomSelect.appendChild(option);
        });
    }

    form.addEventListener('submit', event => {
        event.preventDefault();

        const checkin = form.querySelector('[name="checkin"]');
        const checkout = form.querySelector('[name="checkout"]');

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        if (checkin.value && checkout.value && checkout.value <= checkin.value) {
            checkout.setCustomValidity('La fecha de salida debe ser posterior a la de entrada.');
            checkout.reportValidity();
            return;
        }
        checkout.setCustomValidity('');

        const data = new FormData(form);
        const intro = (config.messages && config.messages.booking) || 'Hola, deseo consultar disponibilidad.';
        const lines = [
            '*' + intro + '*',
            '',
            '• Entrada: ' + formatDate(data.get('checkin')),
            '• Salida: ' + formatDate(data.get('checkout')),
            '• Huéspedes: ' + data.get('guests'),
            '• Habitación: ' + data.get('room'),
            '',
            '¿Tienen disponibilidad? Gracias.'
        ];

        window.open(buildWhatsAppUrl(lines.join('\n')), '_blank', 'noopener');
    });
}

/* ---------- Fechas ---------- */
function initDatePickers() {
    setupDateRange('booking-checkin', 'booking-checkout');
    setupDateRange('contact-checkin', 'contact-checkout');
}

function setupDateRange(checkinId, checkoutId) {
    const checkin = document.getElementById(checkinId);
    const checkout = document.getElementById(checkoutId);
    if (!checkin || !checkout) return;

    const today = todayISO();
    checkin.min = today;

    const sync = () => {
        const base = checkin.value || today;
        checkout.min = addDaysISO(base, 1);
        if (checkout.value && checkout.value <= base) {
            checkout.value = checkout.min;
        }
        checkout.setCustomValidity('');
    };

    checkin.addEventListener('change', sync);
    checkout.addEventListener('change', () => checkout.setCustomValidity(''));
    sync();
}

/* ---------- Botones flotantes ---------- */
function initFloatingButtons() {
    const backToTop = document.getElementById('back-to-top');
    if (!backToTop) return;

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

/* ---------- Animaciones de entrada ---------- */
function initReveal() {
    const items = document.querySelectorAll('[data-reveal]:not(.is-visible)');
    if (!items.length) return;

    if (!('IntersectionObserver' in window)) {
        items.forEach(item => item.classList.add('is-visible'));
        return;
    }

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    items.forEach(item => observer.observe(item));
}

/* Exponer utilidades para catalog.js y contact.js */
window.initReveal = initReveal;
window.buildWhatsAppUrl = buildWhatsAppUrl;
window.formatDate = formatDate;
window.todayISO = todayISO;
window.addDaysISO = addDaysISO;
