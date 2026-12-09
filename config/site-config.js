/**
 * Configuración del sitio - 06 Hotel / Hospedaje
 * -------------------------------------------------
 * Todo el contenido editable del sitio vive en este archivo.
 * Cambia el nombre, los datos de contacto, las habitaciones,
 * promociones y reseñas para adaptar la plantilla a tu negocio.
 */

window.siteConfig = {
    /* ---------- Identidad ---------- */
    businessName: 'Hotel Cumbre Azul',
    legalName: 'Hotel Cumbre Azul S.A.C.',
    tagline: 'Boutique Hotel · Arequipa',
    category: 'Hotel boutique',

    /* ---------- Contacto ---------- */
    phone: '51945625991',
    phoneDisplay: '+51 945 625 991',
    whatsapp: '51945625991',

    email: 'reservas@cumbreazul.pe',
    address: 'Urb. Vallecito 102, Arequipa',
    city: 'Arequipa, Perú',
    mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1912.8368550750734!2d-71.5367!3d-16.4090!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTbCsDI0JzMyLjQiUyA3McKwMzInMTIuMSJX!5e0!3m2!1ses-419!2spe!4v1620000000000!5m2!1ses-419!2spe',
    mapLink: 'https://www.google.com/maps/search/?api=1&query=Vallecito+102+Arequipa',

    /* ---------- Horarios ---------- */
    schedule: [
        ['Check-in', 'Desde 1:00 p.m.'],
        ['Check-out', 'Hasta 11:00 a.m.'],
        ['Desayuno', '6:30 - 10:00 a.m.'],
        ['Recepción', '24 horas']
    ],
    scheduleSummary: 'Check-in 1:00 p.m. · Check-out 11:00 a.m.',
    checkinTime: '13:00',
    checkoutTime: '11:00',

    /* ---------- Redes sociales ---------- */
    social: {
        facebook: 'https://facebook.com/hotelcumbreazul',
        instagram: 'https://instagram.com/hotelcumbreazul',
        tiktok: '',
        tripadvisor: 'https://www.tripadvisor.com/'
    },

    /* ---------- Hero ---------- */
    hero: {
        eyebrow: 'Boutique Hotel en la Ciudad Blanca',
        title: 'Descansa en el corazón de <em>Arequipa</em>.',
        copy: 'Habitaciones elegantes, desayuno buffet y atención personalizada las 24 horas. A solo cinco minutos caminando de la Plaza de Armas.',
        image: 'assets/images/hero/hero.jpg',
        imageAlt: 'Piscina y fachada del Hotel Cumbre Azul al atardecer',
        rating: '4.8',
        ratingLabel: 'Valoración de huéspedes',
        guestsLabel: '+3,500 huéspedes'
    },

    /* ---------- Textos institucionales ---------- */
    aboutText: 'En Hotel Cumbre Azul creemos que el descanso también se diseña. Nuestras 24 habitaciones combinan la calidez de la arquitectura arequipeña con el confort moderno: camas premium, ropa de cama de algodón, Wi-Fi de alta velocidad y un desayuno buffet que celebra los sabores del sur.',

    footerText: 'Un refugio boutique a cinco minutos de la Plaza de Armas. Confort, calidez y la mejor vista de Arequipa.',

    stats: [
        { value: '12+', label: 'Años de experiencia' },
        { value: '24', label: 'Habitaciones' },
        { value: '4.8/5', label: 'Valoración de huéspedes' },
        { value: '5 min', label: 'De la Plaza de Armas' }
    ],

    /* ---------- Servicios / Amenidades ---------- */
    amenities: [
        {
            icon: 'coffee',
            title: 'Desayuno buffet',
            text: 'Sabores locales y opciones continentales cada mañana, de 6:30 a 10:00 a.m.'
        },
        {
            icon: 'wifi',
            title: 'Wi-Fi de alta velocidad',
            text: 'Fibra óptica en todas las habitaciones y áreas comunes, ideal para trabajar.'
        },
        {
            icon: 'car',
            title: 'Cochera privada',
            text: 'Estacionamiento seguro y gratuito para huéspedes, con reserva previa.'
        },
        {
            icon: 'bell',
            title: 'Recepción 24/7',
            text: 'Atención bilingüe y asistencia para tours, traslados y recomendaciones.'
        },
        {
            icon: 'shirt',
            title: 'Lavandería y planchado',
            text: 'Servicio express con entrega el mismo día. Consulta tarifas en recepción.'
        },
        {
            icon: 'shield',
            title: 'Seguridad 24/7',
            text: 'Vigilancia permanente y cámaras de circuito cerrado en accesos y pasillos.'
        },
        {
            icon: 'sun',
            title: 'Terraza panorámica',
            text: 'Un espacio para el café de la tarde con vista a los volcanes de Arequipa.'
        },
        {
            icon: 'map',
            title: 'Tours & traslados',
            text: 'Organizamos city tours, Cañón del Colca y traslado privado al aeropuerto.'
        }
    ],

    /* ---------- Habitaciones ---------- */
    currency: 'S/',
    products: [
        {
            id: 'simple-standard',
            name: 'Habitación Simple Standard',
            category: 'habitaciones',
            description: 'Cama Queen, Wi-Fi de alta velocidad, escritorio y baño privado. Ideal para viajeros solos o estancias cortas.',
            price: 120,
            image: 'assets/images/products/room-simple.jpg',
            featured: false,
            tag: '',
            capacity: '1 - 2 huéspedes',
            size: '18 m²',
            bed: 'Cama Queen',
            amenities: ['Wi-Fi de alta velocidad', 'Smart TV 43"', 'Baño privado', 'Escritorio de trabajo', 'Agua caliente 24 h', 'Desayuno buffet']
        },
        {
            id: 'doble-superior',
            name: 'Habitación Doble Superior',
            category: 'habitaciones',
            description: 'Dos camas Queen, Smart TV, aire acondicionado y vista a la calle. Perfecta para amigos o colegas de viaje.',
            price: 180,
            image: 'assets/images/products/room-double.jpg',
            featured: true,
            tag: 'Más reservada',
            capacity: '2 - 4 huéspedes',
            size: '26 m²',
            bed: '2 camas Queen',
            amenities: ['Wi-Fi de alta velocidad', 'Smart TV 50"', 'Aire acondicionado', 'Baño privado', 'Caja de seguridad', 'Desayuno buffet']
        },
        {
            id: 'familiar',
            name: 'Habitación Familiar',
            category: 'habitaciones',
            description: 'Ambiente amplio con cama King y sofá cama, pensado para familias que buscan comodidad sin renunciar al estilo.',
            price: 240,
            image: 'assets/images/products/room-family.jpg',
            featured: false,
            tag: '',
            capacity: '3 - 4 huéspedes',
            size: '32 m²',
            bed: 'Cama King + sofá cama',
            amenities: ['Wi-Fi de alta velocidad', 'Smart TV 50"', 'Frigobar', 'Baño privado con tina', 'Cuna disponible', 'Desayuno buffet']
        },
        {
            id: 'suite-deluxe',
            name: 'Suite Matrimonial Deluxe',
            category: 'habitaciones',
            description: 'Cama King, Jacuzzi privado, minibar y balcón panorámico con vista al Misti. Nuestra experiencia más especial.',
            price: 280,
            image: 'assets/images/products/room-suite.jpg',
            featured: true,
            tag: 'Suite',
            capacity: '2 huéspedes',
            size: '38 m²',
            bed: 'Cama King',
            amenities: ['Wi-Fi de alta velocidad', 'Jacuzzi privado', 'Balcón panorámico', 'Minibar de cortesía', 'Smart TV 55"', 'Desayuno a la habitación']
        }
    ],

    /* ---------- Promociones ---------- */
    promotions: [
        {
            tag: 'Escapada',
            title: 'Fin de semana en pareja',
            description: 'Dos noches para dos personas con desayuno buffet, late check-out y una copa de bienvenida. Ahorra 20% reservando directo.',
            image: 'assets/images/gallery/promo-weekend.jpg',
            price: 'Desde S/ 288 · 2 noches',
            validUntil: 'Viernes y sábados · hasta el 31 dic 2026'
        },
        {
            tag: 'Romántica',
            title: 'Suite con detalles',
            description: 'Decoración con pétalos, botella de espumante, desayuno servido en la habitación y late check-out hasta la 1:00 p.m.',
            image: 'assets/images/gallery/promo-romance.jpg',
            price: 'Desde S/ 320 / noche',
            validUntil: 'Todo el año · reserva con 3 días de anticipación'
        }
    ],

    /* ---------- Galería ---------- */
    gallery: [
        { image: 'assets/images/gallery/gallery-1.jpg', alt: 'Piscina exterior del hotel rodeada de palmeras', caption: 'Piscina & solárium' },
        { image: 'assets/images/gallery/gallery-2.jpg', alt: 'Piscina iluminada al atardecer', caption: 'Atardeceres en la terraza' },
        { image: 'assets/images/gallery/gallery-3.jpg', alt: 'Habitación con vista a las montañas', caption: 'Vista a los volcanes' },
        { image: 'assets/images/gallery/gallery-4.jpg', alt: 'Sala lounge con vista al jardín', caption: 'Lounge & jardín' },
        { image: 'assets/images/gallery/gallery-5.jpg', alt: 'Baño privado moderno con tina', caption: 'Baños de diseño' },
        { image: 'assets/images/gallery/gallery-6.jpg', alt: 'Restaurante del hotel con mesas preparadas', caption: 'Restaurante' },
        { image: 'assets/images/gallery/gallery-7.jpg', alt: 'Plato de autor servido en el restaurante', caption: 'Cocina de autor' },
        { image: 'assets/images/gallery/gallery-8.jpg', alt: 'Fachada y jardines del hotel', caption: 'Fachada & jardines' }
    ],

    /* ---------- Reseñas ---------- */
    testimonials: [
        {
            name: 'Valeria Mendoza',
            location: 'Lima, Perú',
            date: 'Hace 2 semanas',
            rating: 5,
            text: 'La ubicación es perfecta: caminamos a la Plaza de Armas en cinco minutos. La habitación impecable, las camas muy cómodas y el desayuno espectacular.'
        },
        {
            name: 'Andrés Rojas',
            location: 'Santiago de Chile',
            date: 'Hace 1 mes',
            rating: 5,
            text: 'Viajé por trabajo y encontré el equilibrio ideal: silencio, un escritorio cómodo y Wi-Fi rápido. El personal estuvo atento a cada detalle.'
        },
        {
            name: 'Camila & Diego',
            location: 'Cusco, Perú',
            date: 'Hace 3 semanas',
            rating: 5,
            text: 'Celebramos nuestro aniversario en la Suite Deluxe. El jacuzzi y la vista al Misti hicieron la diferencia. Sin duda volveremos.'
        }
    ],

    /* ---------- Preguntas frecuentes ---------- */
    faqs: [
        {
            question: '¿Cuál es el horario de check-in y check-out?',
            answer: 'El check-in está disponible desde la 1:00 p.m. y el check-out es hasta las 11:00 a.m. Si necesitas llegar antes o salir más tarde, consúltanos: el late check-out tiene un costo de S/ 40 por hora adicional, sujeto a disponibilidad.'
        },
        {
            question: '¿El desayuno está incluido en la tarifa?',
            answer: 'Sí. Todas las tarifas incluyen desayuno buffet de 6:30 a 10:00 a.m. en el comedor. Si tienes una salida temprana, podemos prepararte un desayuno para llevar avisando la noche anterior.'
        },
        {
            question: '¿Tienen estacionamiento?',
            answer: 'Contamos con cochera privada gratuita para huéspedes, sujeta a reserva previa. Indícanos si llegarás en auto al confirmar tu reserva para asignarte un espacio.'
        },
        {
            question: '¿Aceptan mascotas?',
            answer: 'Sí, recibimos mascotas de hasta 10 kg con un cargo de S/ 50 por noche. Por normas de higiene no pueden ingresar al comedor ni a la piscina. Avísanos con anticipación.'
        },
        {
            question: '¿Cómo llego desde el aeropuerto?',
            answer: 'El aeropuerto Alfredo Rodríguez Ballón está a 25-30 minutos en auto. Un taxi cuesta aproximadamente S/ 35-45. También coordinamos un traslado privado con conductor de confianza.'
        },
        {
            question: '¿Qué formas de pago aceptan?',
            answer: 'Aceptamos efectivo, transferencia bancaria, Yape, Plin y tarjetas Visa y Mastercard. El pago se realiza al momento del check-in; para grupos y fechas especiales solicitamos un adelanto del 30%.'
        },
        {
            question: '¿Cuál es la política de cancelación?',
            answer: 'Puedes cancelar sin cargo hasta 48 horas antes de la llegada. Pasado ese plazo se cobra la primera noche. Las tarifas de temporada alta y fechas especiales no son reembolsables.'
        }
    ],

    /* ---------- Mensajes de WhatsApp ---------- */
    messages: {
        general: 'Hola, deseo información sobre disponibilidad en Hotel Cumbre Azul.',
        order: 'Hola, deseo consultar por una reserva de habitación.',
        product: 'Hola, deseo reservar la: ',
        promo: 'Hola, deseo información sobre la promoción: ',
        booking: 'Hola, deseo consultar disponibilidad para las siguientes fechas:'
    }
};
