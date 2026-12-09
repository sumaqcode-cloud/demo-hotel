/**
 * Catalog JS - 06 Hotel Template
 * Renderizado de habitaciones, servicios, promociones, galería,
 * reseñas y preguntas frecuentes a partir de site-config.js
 */

document.addEventListener('DOMContentLoaded', () => {
    renderRooms();
    renderAmenities();
    renderPromotions();
    renderGallery();
    renderTestimonials();
    renderFaqs();
    renderStats();
    initRoomModal();
    initLightbox();
    if (window.initReveal) window.initReveal();
});

const config = window.siteConfig || {};
const icon = (name, className) => (window.getIcon ? window.getIcon(name, className) : '');
const currency = config.currency || 'S/';

function escapeHtml(value) {
    return String(value == null ? '' : value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function whatsappUrl(message) {
    return window.buildWhatsAppUrl ? window.buildWhatsAppUrl(message) : '#';
}

/* ---------- Habitaciones ---------- */
function renderRooms() {
    const container = document.getElementById('products-list');
    if (!container || !Array.isArray(config.products)) return;

    container.innerHTML = config.products.map(product => {
        const message = (config.messages && config.messages.product ? config.messages.product : 'Hola, deseo reservar la: ') + product.name;
        return `
            <article class="product-card" data-reveal>
                <div class="product-image">
                    ${product.tag ? `<span class="product-tag">${escapeHtml(product.tag)}</span>` : ''}
                    <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" loading="lazy" decoding="async" width="800" height="600">
                </div>
                <div class="product-body">
                    <span class="product-cat">Habitación</span>
                    <h3>${escapeHtml(product.name)}</h3>
                    <p class="product-desc">${escapeHtml(product.description)}</p>
                    <ul class="product-meta">
                        <li>${icon('users')}${escapeHtml(product.capacity)}</li>
                        <li>${icon('ruler')}${escapeHtml(product.size)}</li>
                        <li>${icon('bed')}${escapeHtml(product.bed)}</li>
                        <li>${icon('check')}Desayuno</li>
                    </ul>
                    <div class="product-footer">
                        <div class="product-price">
                            <small>Desde</small>
                            <strong>${currency} ${escapeHtml(product.price)}</strong>
                            <span>por noche</span>
                        </div>
                        <div class="product-actions">
                            <button class="btn-details" type="button" data-room-id="${escapeHtml(product.id)}">Detalles</button>
                            <a class="btn-buy-ws" href="${whatsappUrl(message)}" target="_blank" rel="noopener"
                               data-whatsapp="product" data-room-id="${escapeHtml(product.id)}"
                               aria-label="Reservar ${escapeHtml(product.name)} por WhatsApp">
                                ${icon('whatsapp')}
                            </a>
                        </div>
                    </div>
                </div>
            </article>
        `;
    }).join('');

    container.querySelectorAll('.btn-buy-ws').forEach(link => {
        link.addEventListener('click', event => {
            event.preventDefault();
            const product = getProductById(link.getAttribute('data-room-id'));
            if (!product) return;
            const message = (config.messages && config.messages.product ? config.messages.product : 'Hola, deseo reservar la: ') +
                product.name + '. ¿Podrían confirmarme disponibilidad y tarifas?';
            window.open(whatsappUrl(message), '_blank', 'noopener');
        });
    });
}

/* ---------- Servicios ---------- */
function renderAmenities() {
    const container = document.getElementById('amenities-list');
    if (!container || !Array.isArray(config.amenities)) return;

    container.innerHTML = config.amenities.map(amenity => `
        <article class="amenity-card" data-reveal>
            <span class="amenity-icon">${icon(amenity.icon || 'sparkles')}</span>
            <h3>${escapeHtml(amenity.title)}</h3>
            <p>${escapeHtml(amenity.text)}</p>
        </article>
    `).join('');
}

/* ---------- Promociones ---------- */
function renderPromotions() {
    const container = document.getElementById('promos-list');
    const section = document.querySelector('.promos-section');
    if (!container) return;

    if (!Array.isArray(config.promotions) || config.promotions.length === 0) {
        if (section) section.style.display = 'none';
        return;
    }

    container.innerHTML = config.promotions.map(promo => {
        const message = (config.messages && config.messages.promo ? config.messages.promo : 'Hola, deseo información sobre la promoción: ') + promo.title;
        return `
            <article class="promo-card" data-reveal>
                <div class="promo-image">
                    <img src="${escapeHtml(promo.image)}" alt="${escapeHtml(promo.title)}" loading="lazy" decoding="async" width="1200" height="800">
                    ${promo.tag ? `<span class="promo-tag">${escapeHtml(promo.tag)}</span>` : ''}
                </div>
                <div class="promo-body">
                    <h3>${escapeHtml(promo.title)}</h3>
                    <p>${escapeHtml(promo.description)}</p>
                    <div class="promo-footer">
                        <div>
                            <span class="promo-price">${escapeHtml(promo.price)}</span>
                            <span class="promo-valid">${escapeHtml(promo.validUntil)}</span>
                        </div>
                        <a class="promo-link" href="${whatsappUrl(message)}" target="_blank" rel="noopener"
                           data-whatsapp="promo" data-wa-message="${escapeHtml(message)}">
                            Consultar ${icon('arrow-right')}
                        </a>
                    </div>
                </div>
            </article>
        `;
    }).join('');
}

/* ---------- Galería ---------- */
function renderGallery() {
    const container = document.getElementById('gallery-list');
    if (!container || !Array.isArray(config.gallery)) return;

    container.innerHTML = config.gallery.map((photo, index) => `
        <button class="gallery-item" type="button" data-gallery-index="${index}"
                aria-label="Ampliar foto: ${escapeHtml(photo.caption || photo.alt)}">
            <img src="${escapeHtml(photo.image)}" alt="${escapeHtml(photo.alt)}" loading="lazy" decoding="async" width="1200" height="900">
            <span class="gallery-caption">${escapeHtml(photo.caption || '')}</span>
        </button>
    `).join('');

    container.querySelectorAll('.gallery-item').forEach(item => {
        item.addEventListener('click', () => openLightbox(Number(item.getAttribute('data-gallery-index'))));
    });
}

/* ---------- Reseñas ---------- */
function renderTestimonials() {
    const container = document.getElementById('testimonials-list');
    if (!container || !Array.isArray(config.testimonials)) return;

    container.innerHTML = config.testimonials.map(review => {
        const stars = Array.from({ length: 5 }, (_, i) => (
            `<span class="icon" style="opacity:${i < review.rating ? 1 : 0.25}"><svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg></span>`
        )).join('');

        return `
            <article class="testimonial-card" data-reveal>
                <span class="testimonial-quote">${icon('quote')}</span>
                <div class="testimonial-stars" role="img" aria-label="${review.rating} de 5 estrellas">${stars}</div>
                <p class="testimonial-text">“${escapeHtml(review.text)}”</p>
                <div class="testimonial-author">
                    <span class="testimonial-avatar" aria-hidden="true">${escapeHtml(getInitials(review.name))}</span>
                    <div>
                        <strong>${escapeHtml(review.name)}</strong>
                        <span>${escapeHtml(review.location)} · ${escapeHtml(review.date)}</span>
                    </div>
                </div>
            </article>
        `;
    }).join('');
}

function getInitials(name) {
    return String(name || '')
        .replace(/&/g, ' ')
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map(word => word.charAt(0).toUpperCase())
        .join('');
}

/* ---------- Preguntas frecuentes ---------- */
function renderFaqs() {
    const container = document.getElementById('faq-list');
    if (!container || !Array.isArray(config.faqs)) return;

    container.innerHTML = config.faqs.map(faq => `
        <details class="faq-item">
            <summary>${escapeHtml(faq.question)}</summary>
            <div class="faq-answer"><p>${escapeHtml(faq.answer)}</p></div>
        </details>
    `).join('');

    const items = container.querySelectorAll('.faq-item');
    items.forEach(item => {
        item.addEventListener('toggle', () => {
            if (!item.open) return;
            items.forEach(other => {
                if (other !== item) other.open = false;
            });
        });
    });
}

/* ---------- Estadísticas ---------- */
function renderStats() {
    const container = document.getElementById('stats-list');
    if (!container || !Array.isArray(config.stats)) return;

    container.innerHTML = config.stats.map(stat => `
        <div class="stat">
            <strong>${escapeHtml(stat.value)}</strong>
            <span>${escapeHtml(stat.label)}</span>
        </div>
    `).join('');
}

/* ---------- Modal de habitación ---------- */
let lastFocusedElement = null;

function getProductById(id) {
    return (config.products || []).find(product => product.id === id);
}

function initRoomModal() {
    const modal = document.getElementById('room-modal');
    if (!modal) return;

    modal.querySelectorAll('[data-close-modal]').forEach(el => {
        el.addEventListener('click', closeRoomModal);
    });

    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && !modal.hidden) closeRoomModal();
    });
}

function openRoomModal(product, trigger) {
    const modal = document.getElementById('room-modal');
    if (!modal || !product) return;

    lastFocusedElement = trigger || document.activeElement;

    const img = document.getElementById('room-modal-img');
    img.src = product.image;
    img.alt = product.name;

    document.getElementById('room-modal-tag').textContent = product.tag || 'Habitación';
    document.getElementById('room-modal-title').textContent = product.name;
    document.getElementById('room-modal-desc').textContent = product.description;
    document.getElementById('room-modal-price').textContent = currency + ' ' + product.price + ' / noche';

    document.getElementById('room-modal-meta').innerHTML = [
        `<span>${icon('users')}${escapeHtml(product.capacity)}</span>`,
        `<span>${icon('ruler')}${escapeHtml(product.size)}</span>`,
        `<span>${icon('bed')}${escapeHtml(product.bed)}</span>`
    ].join('');

    document.getElementById('room-modal-amenities').innerHTML = (product.amenities || []).map(item => (
        `<li>${icon('check')}${escapeHtml(item)}</li>`
    )).join('');

    const cta = document.getElementById('room-modal-cta');
    const message = (config.messages && config.messages.product ? config.messages.product : 'Hola, deseo reservar la: ') +
        product.name + '. ¿Podrían confirmarme disponibilidad y tarifas?';
    cta.href = whatsappUrl(message);
    cta.target = '_blank';
    cta.rel = 'noopener';
    cta.onclick = null;

    modal.hidden = false;
    document.body.classList.add('no-scroll');
    const closeBtn = modal.querySelector('.modal-close');
    if (closeBtn) closeBtn.focus();
}

function closeRoomModal() {
    const modal = document.getElementById('room-modal');
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove('no-scroll');
    if (lastFocusedElement) lastFocusedElement.focus();
}

// Delegación para los botones "Detalles" generados dinámicamente.
document.addEventListener('click', event => {
    const trigger = event.target.closest('.btn-details');
    if (!trigger) return;
    const product = getProductById(trigger.getAttribute('data-room-id'));
    if (product) openRoomModal(product, trigger);
});

/* ---------- Lightbox de galería ---------- */
let lightboxIndex = 0;

function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    if (!lightbox) return;

    lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
    lightbox.querySelector('.lightbox-prev').addEventListener('click', () => moveLightbox(-1));
    lightbox.querySelector('.lightbox-next').addEventListener('click', () => moveLightbox(1));

    lightbox.addEventListener('click', event => {
        if (event.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', event => {
        if (lightbox.hidden) return;
        if (event.key === 'Escape') closeLightbox();
        if (event.key === 'ArrowLeft') moveLightbox(-1);
        if (event.key === 'ArrowRight') moveLightbox(1);
    });
}

function openLightbox(index) {
    const lightbox = document.getElementById('lightbox');
    if (!lightbox) return;
    lastFocusedElement = document.activeElement;
    lightboxIndex = index;
    updateLightbox();
    lightbox.hidden = false;
    document.body.classList.add('no-scroll');
    const closeBtn = lightbox.querySelector('.lightbox-close');
    if (closeBtn) closeBtn.focus();
}

function moveLightbox(direction) {
    const total = (config.gallery || []).length;
    if (!total) return;
    lightboxIndex = (lightboxIndex + direction + total) % total;
    updateLightbox();
}

function updateLightbox() {
    const photos = config.gallery || [];
    const photo = photos[lightboxIndex];
    if (!photo) return;

    const img = document.getElementById('lightbox-img');
    img.src = photo.image;
    img.alt = photo.alt;
    document.getElementById('lightbox-caption').textContent = photo.caption || photo.alt;
    document.getElementById('lightbox-counter').textContent = (lightboxIndex + 1) + ' / ' + photos.length;
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.classList.remove('no-scroll');
    if (lastFocusedElement) lastFocusedElement.focus();
}
