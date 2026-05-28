/**
 * ═══════════════════════════════════════════════════════════════════
 * CONFIGURACIÓN CENTRAL — HOTEL VALLE COLORADO
 * ═══════════════════════════════════════════════════════════════════
 * Editá este archivo para cambiar textos, imágenes, contacto y links.
 * No es necesario tocar los componentes para actualizar el contenido.
 */

export const siteConfig = {
  // ─── MARCA ─────────────────────────────────────────────────────────
  brand: {
    name: 'Hotel Valle Colorado',
    tagline: 'Villa Unión · La Rioja · Argentina',
    // CAMBIAR: ruta a tu logo (PNG/SVG en /public/images/)
    logo: '/images/logo.png',
    logoAlt: 'Logo Hotel Valle Colorado',
    // Si aún no tenés logo, se muestra el texto estilizado
    useTextLogo: true,
  },

  // ─── CONTACTO ──────────────────────────────────────────────────────
  contact: {
    // Principal: llamadas y WhatsApp
    phone: '380 444-8511',
    phoneDisplay: '+54 380 444-8511',
    phoneHref: 'tel:+543804448511',
    whatsappNumber: '543804448511',
    // Secundario: solo WhatsApp
    whatsappSecondaryNumber: '5493804263077',
    whatsappSecondaryDisplay: '+54 9 380 4 26-3077',
    whatsappMessage:
      'Hola, me interesa reservar en Hotel Valle Colorado. ¿Tienen disponibilidad?',
    email: 'vallecolorado_info@yahoo.com.ar',
    emailHref: 'mailto:vallecolorado_info@yahoo.com.ar',
  },

  // ─── DIRECCIÓN ───────────────────────────────────────────────────────
  address: {
    street: 'Ruta Nacional 76, Km 203, Villa Unión, La Rioja, Argentina',
    mapsUrl:
      'https://maps.google.com/?q=Ruta+Nacional+76+Km+203+Villa+Unión+La+Rioja+Argentina',
    mapsEmbed:
      'https://maps.google.com/maps?q=Ruta+Nacional+76,+Km+203,+Villa+Unión,+La+Rioja,+Argentina&hl=es&z=15&output=embed',
  },

  // ─── REDES SOCIALES ────────────────────────────────────────────────
  social: {
    instagram: 'https://instagram.com/hotelvallecolorado',
    facebook: 'https://facebook.com/hotelvallecolorado',
    tripadvisor: 'https://tripadvisor.com',
  },

  // ─── NAVEGACIÓN ────────────────────────────────────────────────────
  navLinks: [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Habitaciones', href: '#habitaciones' },
    { label: 'Servicios', href: '#servicios' },
    { label: 'Galería', href: '#galeria' },
    { label: 'Ubicación', href: '#ubicacion' },
    { label: 'Contacto', href: '#contacto' },
  ],

  // ─── RESERVAS (check-in / check-out / tipos) ───────────────────────
  booking: {
    checkInTime: '14:00',
    checkOutTime: '10:00',
    roomTypes: [
      {
        id: 'cabana',
        label: 'Cabaña',
        capacity: 5,
        capacityLabel: 'Hasta 5 personas',
      },
      {
        id: 'individual',
        label: 'Habitación Individual',
        capacity: 1,
        capacityLabel: '1 persona',
      },
      {
        id: 'doble',
        label: 'Habitación Doble',
        capacity: 2,
        capacityLabel: '2 personas',
      },
      {
        id: 'triple',
        label: 'Habitación Triple',
        capacity: 3,
        capacityLabel: '3 personas',
      },
      {
        id: 'cuadruple',
        label: 'Habitación Cuádruple',
        capacity: 4,
        capacityLabel: '4 personas',
      },
    ],
  },

  hero: {
    // CAMBIAR: imagen o video de fondo (colocar en /public/images/)
    backgroundImage: '/images/hero-hotel.jpg',
    // Opcional: video de fondo (descomentar y usar en Hero.jsx)
    // backgroundVideo: '/videos/hero.mp4',
    title: 'Escapadas con encanto entre montañas y atardeceres',
    subtitle: 'Cabañas y habitaciones en Villa Unión, La Rioja · 19 unidades con todo el confort',
    ctaPrimary: 'Reservar Ahora',
    ctaSecondary: 'Ver Habitaciones',
  },

  // ─── EXPERIENCIA / SERVICIOS ───────────────────────────────────────
  experience: {
    heading: 'La Experiencia',
    subheading: 'Cada detalle pensado para tu descanso entre la montaña y el cielo riojano',
    items: [
      {
        icon: 'mountain',
        title: 'Naturaleza',
        description: 'Paisajes únicos, aire puro y conexión con la tierra riojana.',
      },
      {
        icon: 'bed',
        title: 'Confort',
        description: 'Ambientes climatizados, amoblamiento completo y descanso absoluto.',
      },
      {
        icon: 'leaf',
        title: 'Tranquilidad',
        description: 'Silencio, privacidad y ritmo pausado para desconectar de verdad.',
      },
      {
        icon: 'utensils',
        title: 'Gastronomía',
        description: 'Sabores regionales y momentos íntimos para compartir en pareja.',
      },
      {
        icon: 'waves',
        title: 'Piscina',
        description: 'Agua refrescante bajo el sol de La Rioja, en un entorno exclusivo.',
      },
      {
        icon: 'camera',
        title: 'Paisajes',
        description: 'Atardeceres dorados y vistas que quedan grabadas para siempre.',
      },
    ],
  },

  // ─── HABITACIONES ──────────────────────────────────────────────────
  rooms: {
    heading: 'Habitaciones y Cabañas',
    subheading:
      '19 unidades entre cabañas y habitaciones individuales, dobles, triples y cuádruples. Ambiente climatizado, TV cable y amoblamiento completo.',
    totalUnits: 19,
    items: [
      {
        id: 'cabana',
        name: 'Cabañas Valle Colorado',
        capacity: 5,
        capacityLabel: 'Hasta 5 personas',
        description:
          'Cabañas de ladrillo y piedra con espacio para familias o grupos. Living-comedor, cocina equipada, dormitorios confortables y ambiente climatizado.',
        price: 'Consultar tarifa',
        image: '/images/rooms/cabana.jpg',
        amenities: [
          'Hasta 5 huéspedes',
          'Ambiente climatizado',
          'TV cable',
          'Amoblada y equipada',
          'Estacionamiento',
        ],
      },
      {
        id: 'individual',
        name: 'Habitación Individual',
        capacity: 1,
        capacityLabel: '1 persona',
        description:
          'Ideal para viajeros solos. Cama individual, baño privado, ambiente climatizado, TV cable y todo lo necesario para un descanso reparador.',
        price: 'Consultar tarifa',
        image: '/images/rooms/individual.jpg',
        amenities: ['1 cama individual', 'Baño privado', 'Climatización', 'TV cable'],
      },
      {
        id: 'doble',
        name: 'Habitación Doble',
        capacity: 2,
        capacityLabel: '2 personas',
        description:
          'Perfecta para parejas o amigos. Cama matrimonial o dos camas, baño privado, ropero, TV cable y ambiente climatizado.',
        price: 'Consultar tarifa',
        image: '/images/rooms/doble.jpg',
        amenities: ['Cama doble', 'Baño privado', 'Climatización', 'TV cable'],
      },
      {
        id: 'triple',
        name: 'Habitación Triple',
        capacity: 3,
        capacityLabel: '3 personas',
        description:
          'Espacio amplio para tres huéspedes. Configuración flexible de camas, baño privado, amenities completos y ambiente climatizado.',
        price: 'Consultar tarifa',
        image: '/images/rooms/triple.jpg',
        amenities: ['3 camas', 'Baño privado', 'Climatización', 'TV cable'],
      },
      {
        id: 'cuadruple',
        name: 'Habitación Cuádruple',
        capacity: 4,
        capacityLabel: '4 personas',
        description:
          'Ideal para familias pequeñas o grupos. Cuatro camas, baño privado, área de descanso, microondas y heladera en unidad seleccionada.',
        price: 'Consultar tarifa',
        image: '/images/rooms/cuadruple.jpg',
        amenities: ['4 camas', 'Baño privado', 'Climatización', 'TV cable'],
      },
    ],
  },

  // ─── GALERÍA ───────────────────────────────────────────────────────
  gallery: {
    heading: 'Galería',
    subheading: 'Conocé nuestras cabañas, habitaciones y espacios en Villa Unión',
    images: [
      { src: '/images/hero-hotel.jpg', alt: 'Fachada Cabañas Valle Colorado', tall: true },
      { src: '/images/gallery/hotel-19.jpg', alt: 'Piscina del hotel', tall: false },
      { src: '/images/gallery/hotel-08.jpg', alt: 'Habitación doble', tall: false },
      { src: '/images/gallery/hotel-20.jpg', alt: 'Habitación cuádruple', tall: true },
      { src: '/images/gallery/hotel-12.jpg', alt: 'Comedor de cabaña', tall: false },
      { src: '/images/gallery/hotel-01.jpg', alt: 'Detalle interior habitación', tall: false },
      { src: '/images/gallery/hotel-04.jpg', alt: 'Habitación individual', tall: false },
      { src: '/images/gallery/hotel-11.jpg', alt: 'Habitación triple', tall: true },
      { src: '/images/gallery/hotel-02.jpg', alt: 'Baño privado', tall: false },
      { src: '/images/gallery/hotel-03.jpg', alt: 'Vista interior cabaña', tall: false },
      { src: '/images/gallery/hotel-05.jpg', alt: 'Ambiente climatizado', tall: false },
      { src: '/images/gallery/hotel-06.jpg', alt: 'Dormitorio confortable', tall: true },
      { src: '/images/gallery/hotel-07.jpg', alt: 'Detalle de habitación', tall: false },
      { src: '/images/gallery/hotel-09.jpg', alt: 'Espacio de descanso', tall: false },
      { src: '/images/gallery/hotel-10.jpg', alt: 'Habitación equipada', tall: false },
      { src: '/images/gallery/hotel-13.jpg', alt: 'Roperos y amenities', tall: true },
      { src: '/images/gallery/hotel-14.jpg', alt: 'Living de cabaña', tall: false },
      { src: '/images/gallery/hotel-15.jpg', alt: 'Cocina equipada', tall: false },
      { src: '/images/gallery/hotel-16.jpg', alt: 'Área común', tall: false },
      { src: '/images/gallery/hotel-17.jpg', alt: 'Detalle arquitectónico ladrillo', tall: true },
      { src: '/images/gallery/hotel-18.jpg', alt: 'Terraza y exterior', tall: false },
      { src: '/images/gallery/hotel-21.jpg', alt: 'Vista nocturna del complejo', tall: false },
      { src: '/images/gallery/hotel-22.jpg', alt: 'Entorno natural La Rioja', tall: false },
    ],
  },

  // ─── DESTINOS CERCANOS ─────────────────────────────────────────────
  destinations: {
    heading: 'Destinos cercanos',
    subheading: 'Explorá los tesoros naturales de La Rioja desde una base privilegiada',
    items: [
      {
        name: 'Talampaya',
        description:
          'Patrimonio de la Humanidad. Formaciones rojas, historia geológica y paisajes de otro planeta.',
        distance: '~40 km',
        image: '/images/destinations/talampaya.jpg',
      },
      {
        name: 'Laguna Brava',
        description:
          'Reserva provincial de altura. Flamencos, volcanes y lagunas en un escenario único.',
        distance: '~180 km',
        image: '/images/destinations/laguna-brava.jpg',
      },
      {
        name: 'Cañón del Triásico',
        description:
          'Fósiles, senderos y formaciones que narran millones de años de historia natural.',
        distance: '~4 km',
        image: '/images/destinations/canon-triasico.jpg',
      },
    ],
  },

  // ─── TESTIMONIOS ───────────────────────────────────────────────────
  testimonials: {
    heading: 'Lo que dicen nuestros huéspedes',
    items: [
      {
        text: 'Increíble experiencia entre montañas y tranquilidad. El lugar superó todas nuestras expectativas.',
        author: 'María & Carlos',
        location: 'Buenos Aires',
        rating: 5,
      },
      {
        text: 'Perfecto para una escapada romántica. Atención impecable y atardeceres que no olvidamos.',
        author: 'Luciana R.',
        location: 'Córdoba',
        rating: 5,
      },
      {
        text: 'Base ideal para visitar Talampaya. Habitaciones cómodas y un ambiente muy acogedor.',
        author: 'Diego M.',
        location: 'Mendoza',
        rating: 5,
      },
    ],
  },

  // ─── CTA FINAL ─────────────────────────────────────────────────────
  cta: {
    backgroundImage: '/images/gallery/hotel-19.jpg',
    title: 'Tu próxima escapada comienza aquí.',
    button: 'Reservar por WhatsApp',
  },

  // ─── INTRO (sección sobre el hotel) ────────────────────────────────
  about: {
    heading: 'Valle Colorado',
    highlight: '19 unidades entre cabañas y habitaciones en Villa Unión',
    paragraphs: [
      'En **Hotel Valle Colorado** encontrás cabañas de ladrillo y piedra para hasta 5 personas, y habitaciones individuales, dobles, triples y cuádruples con ambiente climatizado, TV cable y amoblamiento completo.',
      'Un refugio acogedor en La Rioja, ideal para descansar, disfrutar la piscina y explorar Talampaya, Laguna Brava y los paisajes únicos de la región.',
    ],
    image: '/images/hero-hotel.jpg',
    features: [
      {
        icon: 'bed',
        title: '19 habitaciones',
        description: 'Cabañas y habitaciones para 1 a 5 personas',
      },
      { icon: 'car', title: 'Estacionamiento', description: 'Acceso directo y seguro' },
      { icon: 'coffee', title: 'Desayuno', description: 'Productos regionales de calidad' },
      { icon: 'shield', title: 'Atención personalizada', description: 'Atención cordial y cercana' },
      { icon: 'wifi', title: 'Wi-Fi', description: 'Conexión en todas las áreas' },
    ],
  },

  copyright: `© ${new Date().getFullYear()} Hotel Valle Colorado. Todos los derechos reservados.`,
}

/** Genera URL de WhatsApp con mensaje codificado */
export function getWhatsAppUrl(customMessage, number) {
  const { whatsappNumber, whatsappMessage } = siteConfig.contact
  const msg = encodeURIComponent(customMessage || whatsappMessage)
  const target = number || whatsappNumber
  return `https://wa.me/${target}?text=${msg}`
}
