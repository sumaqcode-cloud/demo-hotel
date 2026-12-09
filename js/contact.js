/**
 * Contact JS - 06 Hotel Template
 * Formulario de reservas: validación y envío formateado a WhatsApp.
 */

document.addEventListener('DOMContentLoaded', initContactForm);

function initContactForm() {
    const form = document.getElementById('contact-form');
    const config = window.siteConfig;
    if (!form || !config) return;

    const feedback = document.getElementById('form-feedback');
    const roomSelect = document.getElementById('contact-room');

    if (roomSelect && Array.isArray(config.products)) {
        config.products.forEach(product => {
            const option = document.createElement('option');
            option.value = product.name;
            option.textContent = product.name + ' · ' + (config.currency || 'S/') + ' ' + product.price;
            roomSelect.appendChild(option);
        });
    }

    const fields = form.querySelectorAll('input, select, textarea');
    fields.forEach(field => {
        field.addEventListener('input', () => {
            field.classList.remove('is-invalid');
            field.setCustomValidity('');
        });
    });

    form.addEventListener('submit', event => {
        event.preventDefault();

        fields.forEach(field => field.classList.remove('is-invalid'));

        const checkin = form.querySelector('[name="checkin"]');
        const checkout = form.querySelector('[name="checkout"]');

        if (!form.checkValidity()) {
            fields.forEach(field => {
                if (!field.checkValidity()) field.classList.add('is-invalid');
            });
            form.reportValidity();
            return;
        }

        if (checkin.value && checkout.value && checkout.value <= checkin.value) {
            checkout.setCustomValidity('La fecha de salida debe ser posterior a la de entrada.');
            checkout.classList.add('is-invalid');
            checkout.reportValidity();
            return;
        }
        checkout.setCustomValidity('');

        const data = new FormData(form);
        const nights = countNights(data.get('checkin'), data.get('checkout'));
        const intro = (config.messages && config.messages.order) || 'Hola, deseo consultar por una reserva.';

        const lines = [
            '*' + intro + '*',
            '',
            '• Nombre: ' + (data.get('name') || ''),
            '• Teléfono: ' + (data.get('phone') || ''),
            data.get('email') ? '• Correo: ' + data.get('email') : null,
            '• Entrada: ' + window.formatDate(data.get('checkin')),
            '• Salida: ' + window.formatDate(data.get('checkout')),
            '• Noches: ' + nights,
            '• Huéspedes: ' + data.get('guests'),
            '• Habitación: ' + data.get('roomType'),
            data.get('message') ? '• Comentarios: ' + data.get('message') : null,
            '',
            'Quedo atento a la confirmación. ¡Gracias!'
        ].filter(line => line !== null);

        const url = window.buildWhatsAppUrl(lines.join('\n'));
        window.open(url, '_blank', 'noopener');

        if (feedback) {
            feedback.textContent = '¡Gracias! Abrimos WhatsApp con tu solicitud. Si no se abrió, revisa el bloqueo de ventanas emergentes.';
            feedback.classList.add('is-visible');
            window.setTimeout(() => feedback.classList.remove('is-visible'), 8000);
        }

        form.reset();
    });
}

function countNights(checkin, checkout) {
    if (!checkin || !checkout) return 0;
    const start = new Date(checkin + 'T00:00:00');
    const end = new Date(checkout + 'T00:00:00');
    const diff = Math.round((end - start) / 86400000);
    return diff > 0 ? diff : 0;
}
