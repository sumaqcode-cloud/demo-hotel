# Plantilla 06 — Hotel / Hospedaje

Sitio web completo para hoteles, hostales y alojamientos turísticos. Incluye portada con buscador de disponibilidad, habitaciones, servicios, promociones, galería con lightbox, opiniones, preguntas frecuentes, formulario de reserva y mapa. No requiere backend: todas las reservas y consultas se envían por WhatsApp.

Diseñado por **Sumaq Code Studio**.

---

## Contenido

- **Diseño de lujo:** tipografía clásica (`Cinzel`) con paleta azul navy, dorado y crema.
- **Buscador de disponibilidad:** fechas, huéspedes y tipo de habitación; valida mínimos y arma el mensaje de WhatsApp.
- **Catálogo de habitaciones:** 4 tarjetas con precio, capacidad, tamaño y ficha ampliada en modal.
- **Servicios y promociones:** 8 amenidades y 2 paquetes con imágenes reales.
- **Galería lightbox:** 8 fotos con navegación por teclado y botones.
- **Opiniones y FAQ:** reseñas verificadas y acordeón de preguntas frecuentes.
- **Formulario de reserva:** validación, cálculo de noches y mensaje formateado a WhatsApp.
- **SEO y accesibilidad:** metadatos Open Graph, datos estructurados `Hotel` (JSON-LD), `robots.txt`, `sitemap.xml`, foco visible y etiquetas ARIA.

---

## Estructura

```
06-hotel-template/
├── index.html
├── robots.txt
├── sitemap.xml
├── config/
│   └── site-config.js      ← todo el contenido editable
├── css/
│   ├── style.css
│   └── responsive.css
├── js/
│   ├── main.js             ← configuración, navegación, fechas, WhatsApp
│   ├── catalog.js          ← habitaciones, servicios, galería, reseñas, FAQ
│   ├── contact.js          ← formulario de reserva
│   └── icons.js            ← iconos SVG
└── assets/
    ├── images/
    └── logo/
```

---

## Personalización rápida

Casi todo se edita en **`config/site-config.js`**:

| Campo | Qué controla |
| --- | --- |
| `businessName`, `legalName`, `tagline` | Nombre y eslogan del negocio |
| `phone`, `phoneDisplay`, `whatsapp` | Teléfono y número de WhatsApp (solo dígitos en `whatsapp`) |
| `email`, `address`, `city` | Datos de contacto |
| `mapEmbedUrl`, `mapLink` | Mapa embebido y enlace a Google Maps |
| `schedule`, `scheduleSummary` | Horarios de check-in, desayuno y recepción |
| `hero` | Texto, imagen y valoración de la portada |
| `aboutText`, `footerText`, `stats` | Textos institucionales y cifras |
| `amenities` | Servicios (icono, título y descripción) |
| `products` | Habitaciones: precio, capacidad, tamaño, cama y amenities |
| `promotions` | Promociones con imagen, precio y vigencia |
| `gallery` | Fotos de la galería con texto alternativo |
| `testimonials` | Reseñas de huéspedes |
| `faqs` | Preguntas frecuentes |
| `messages` | Mensajes precargados de WhatsApp |

### Cambiar el nombre del negocio

1. Edita `businessName` y `tagline` en `config/site-config.js`.
2. Cambia el título, la descripción y las etiquetas Open Graph en `index.html`.
3. Actualiza los datos estructurados (`JSON-LD`) y la dirección en el mismo archivo.
4. Reemplaza el logo en `assets/logo/favicon.svg` si lo deseas.

### Cambiar fotos

Sustituye los archivos dentro de `assets/images/` manteniendo los mismos nombres, o actualiza las rutas en `site-config.js`. Usa imágenes horizontales de al menos 1200 px para portada y galería.

### Cambiar el número de WhatsApp

Edita `whatsapp` (solo dígitos, con código de país) y `phoneDisplay` (formato visible) en `site-config.js`. Todos los botones y formularios se actualizan automáticamente.

---

## Cómo probarlo

Abre `index.html` directamente en el navegador o levanta un servidor local:

```bash
python -m http.server 8099
```

Luego visita `http://127.0.0.1:8099/`.

> Para que el mapa y las fuentes de Google carguen correctamente, se recomienda verlo desde un servidor local o un dominio real.

---

## Notas

- No hay base de datos ni panel de administración: el contenido vive en `site-config.js`.
- Los formularios no envían correos; abren WhatsApp con el mensaje ya redactado.
- Antes de publicar, reemplaza el dominio de ejemplo `hotelcumbreazul.pe` en `index.html`, `robots.txt` y `sitemap.xml`.
- Las reseñas, cifras y datos del hotel son de ejemplo y deben adaptarse al negocio real.
