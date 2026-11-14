export const NAV_ITEMS = [
  { label: 'Inicio', path: '/', end: true },
  { label: 'Servicios', path: '/servicios' },
  { label: 'Trabajos Previos', path: '/trabajos' },
  { label: 'Nosotros', path: '/nosotros' },
  { label: 'Contacto', path: '/contacto', isCta: true }
]

export const BUSINESS_INFO = {
  name: 'Tecno Albert',
  tagline: 'Tu servicio técnico de Labranza',
  location: 'Labranza, Temuco — Región de la Araucanía',
  mapEmbedUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=-72.7750%2C-38.7780%2C-72.7250%2C-38.7450&layer=mapnik&marker=-38.7615%2C-72.7505',
  googleMapsUrl: 'https://www.google.com/maps/place/Labranza,+Temuco,+Araucan%C3%ADa',
  whatsappNumber: '56930737118',
  whatsappDisplay: '+56 9 3073 7118',
  whatsappUrl: 'https://wa.me/56930737118',
  instagramHandle: '@tecnoalbertlabranza',
  instagramUrl: 'https://www.instagram.com/tecnoalbertlabranza/?hl=es',
  logo: '/images/logo_empresa.png'
}

export function getWhatsAppLink(customMessage) {
  const text = encodeURIComponent(
    customMessage ||
      'Hola Tecno Albert, vengo desde tu página web y necesito consultar por una revisión / servicio técnico.'
  )
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${text}`
}

export const SUPPORTED_BRANDS = [
  { name: 'PlayStation', category: 'PS4 · PS5' },
  { name: 'Xbox', category: 'One · Series X|S' },
  { name: 'Nintendo', category: 'Switch · OLED' },
  { name: 'ASUS', category: 'TUF · ROG · VivoBook' },
  { name: 'Lenovo', category: 'IdeaPad · Legion' },
  { name: 'HP', category: 'Pavilion · Victus' },
  { name: 'Acer', category: 'Nitro · Aspire' },
  { name: 'MSI', category: 'Gaming · Katana' },
  { name: 'Dell', category: 'Inspiron · G-Series' },
  { name: 'AMD / Intel / NVIDIA', category: 'PC de Torre & GPUs' }
]

export const BEFORE_AFTER_CASES = [
  {
    id: 'placa-tuf',
    title: 'Notebook · Turbinas (ASUS TUF)',
    subtitle: 'Limpieza profunda de ventiladores FCN, heatpipes de cobre y placa madre.',
    beforeImg: '/images/trabajos/antes_placa_tuf.jpg',
    afterImg: '/images/trabajos/despues_placa_tuf.jpg',
    beforeLabel: 'ANTES · Con polvo',
    afterLabel: 'DESPUÉS · Limpio'
  },
  {
    id: 'ryzen-am5',
    title: 'PC · Ryzen 7 7800X3D',
    subtitle: 'Retiro de pasta térmica degradada en socket AM5 y limpieza completa del IHS.',
    beforeImg: '/images/trabajos/antes_ryzen_am5.jpg',
    afterImg: '/images/trabajos/despues_ryzen_am5.jpg',
    beforeLabel: 'ANTES · Pasta seca',
    afterLabel: 'DESPUÉS · Impecable'
  },
  {
    id: 'pasta-tuf',
    title: 'Notebook · Pasta y Pads',
    subtitle: 'Recambio de compuesto térmico reseco en CPU y GPU dedicada.',
    beforeImg: '/images/trabajos/antes_pasta_tuf.jpg',
    afterImg: '/images/trabajos/despues_pasta_tuf.jpg',
    beforeLabel: 'ANTES · Reseca',
    afterLabel: 'DESPUÉS · Renovada'
  },
  {
    id: 'cooler-pc',
    title: 'PC · Disipador CPU',
    subtitle: 'Desarme y lavado de aletas de aluminio obstruidas por pelusa.',
    beforeImg: '/images/trabajos/antes_pc_cooler.jpg',
    afterImg: '/images/trabajos/despues_pc_cooler.jpg',
    beforeLabel: 'ANTES · Saturado',
    afterLabel: 'DESPUÉS · Despejado'
  }
]

export const MAIN_CATEGORIES = [
  {
    id: 'consolas',
    iconType: 'consola',
    nombre: 'Consolas',
    subtitulo: 'PS4 · PS5 · Xbox · Nintendo Switch',
    tag: 'Revisión total',
    imagen: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?q=80&w=1400',
    descripcion:
      'Mantención térmica, limpieza de turbinas, puertos HDMI y reparación de controles con drift.',
    puntosClave: [
      'Pasta de alto rendimiento y metal líquido en PS5',
      'Reparación de drift en controles y puertos HDMI',
      'Diagnóstico de fuente de poder, lector y placa'
    ],
    color: '#2a3b47'
  },
  {
    id: 'pc-torre',
    iconType: 'pc-torre',
    nombre: 'PC de Torre',
    subtitulo: 'Desktop · Oficina · Gamer',
    tag: 'Alto rendimiento',
    imagen: '/images/trabajos/real_pc_torre_gabinete.jpg',
    descripcion:
      'Limpieza integral, cambio de pasta en CPU/GPU, armado a medida, upgrades y solución a fallas.',
    puntosClave: [
      'Mantención de gabinete, GPU y disipadores',
      'Formateo limpio o clonación exacta a SSD',
      'Armado, gestión de cables y diagnóstico'
    ],
    color: '#3c5263'
  },
  {
    id: 'laptops',
    iconType: 'laptop',
    nombre: 'Laptops',
    subtitulo: 'Todas las marcas · Estudio y Gamer',
    tag: 'Especialidad',
    imagen: '/images/trabajos/real_tuf_abierto_limpio.jpg',
    descripcion:
      'Aumentamos la velocidad con SSD/RAM, bajamos temperaturas y reparamos bisagras, pantallas o teclados.',
    puntosClave: [
      'Upgrade SSD / NVMe con clonación sin perder datos',
      'Reconstrucción de bisagras, pantallas y teclados',
      'Limpieza interna de turbinas y thermal pads'
    ],
    color: '#4a6578'
  }
]

export const BASIC_SERVICES = [
  {
    id: 'formateo',
    iconType: 'formateo',
    tag: 'Software',
    title: 'Formateo e Instalación',
    desc: 'Windows 10/11 limpio, drivers oficiales, programas esenciales y respaldo previo.',
    waMessage: 'Hola Tecno Albert, quiero consultar por Formateo e Instalación de Sistema.'
  },
  {
    id: 'mantencion',
    iconType: 'mantencion',
    tag: 'Preventivo',
    title: 'Mantención Completa',
    desc: 'Desarme total, limpieza de polvo en turbinas, radiadores y placa.',
    waMessage: 'Hola Tecno Albert, quiero consultar por una Mantención Completa.'
  },
  {
    id: 'pasta-termica',
    iconType: 'pasta-termica',
    tag: 'Temperatura',
    title: 'Pasta Térmica y Pads',
    desc: 'Pasta de alta conductividad, thermal pads nuevos y metal líquido.',
    waMessage: 'Hola Tecno Albert, quiero consultar por cambio de pasta térmica.'
  },
  {
    id: 'ssd-ram',
    iconType: 'ssd-ram',
    tag: 'Velocidad',
    title: 'Upgrade SSD y RAM',
    desc: 'Disco SSD/NVMe con opción de clonación exacta sin perder archivos.',
    waMessage: 'Hola Tecno Albert, quiero mejorar la velocidad con SSD o RAM.'
  },
  {
    id: 'controles-hdmi',
    iconType: 'controles-hdmi',
    tag: 'Consolas',
    title: 'Controles y HDMI',
    desc: 'Solución a drift en análogos y cambio de puertos HDMI sin imagen.',
    waMessage: 'Hola Tecno Albert, necesito reparar un control o puerto HDMI.'
  },
  {
    id: 'pantallas-bisagras',
    iconType: 'pantallas-bisagras',
    tag: 'Laptops',
    title: 'Pantallas y Bisagras',
    desc: 'Cambio de pantallas, teclados, baterías y reconstrucción de bisagras.',
    waMessage: 'Hola Tecno Albert, consulto por pantalla, teclado o bisagras de laptop.'
  },
  {
    id: 'electronica-placa',
    iconType: 'electronica-placa',
    tag: 'Diagnóstico',
    title: 'Revisión de Placa',
    desc: 'Equipos que no encienden, humedad, cortos o fallas de carga.',
    waMessage: 'Hola Tecno Albert, tengo un equipo que falla o no enciende.'
  },
  {
    id: 'armado-optimizacion',
    iconType: 'armado-optimizacion',
    tag: 'PC Gamer',
    title: 'Armado y Optimización',
    desc: 'Ensamblaje de PC de torre, gestión de cables, BIOS y ajustes.',
    waMessage: 'Hola Tecno Albert, quiero consultar por armado u optimización de PC.'
  }
]

export const PREVIOUS_WORKS = [
  {
    id: 1,
    categoria: 'PC de Torre',
    titulo: 'Mantención PC Gamer · Ryzen 7 7800X3D',
    detalle: 'Limpieza de gabinete, ventiladores y renovación térmica completa.',
    ubicacion: 'Labranza',
    img: '/images/trabajos/real_pc_torre_cooler_limpio.jpg'
  },
  {
    id: 2,
    categoria: 'Laptops',
    titulo: 'Mantención Interna · ASUS TUF F15',
    detalle: 'Limpieza profunda de turbinas FCN, heatpipes de cobre y placa.',
    ubicacion: 'Labranza',
    img: '/images/trabajos/real_tuf_abierto_limpio.jpg'
  },
  {
    id: 3,
    categoria: 'PC de Torre',
    titulo: 'Limpieza GPU Gigabyte EAGLE',
    detalle: 'Despeje de polvo en aspas y radiador de tarjeta gráfica.',
    ubicacion: 'Labranza',
    img: '/images/trabajos/real_pc_gpu_gigabyte.jpg'
  },
  {
    id: 4,
    categoria: 'PC de Torre',
    titulo: 'Pasta Térmica en X · Socket AM5',
    detalle: 'Aplicación óptima sobre procesador AMD Ryzen 7 7800X3D.',
    ubicacion: 'Labranza',
    img: '/images/trabajos/real_pc_ryzen_pasta_x.jpg'
  },
  {
    id: 5,
    categoria: 'Laptops',
    titulo: 'Limpieza Espejo CPU y GPU NVIDIA',
    detalle: 'Retiro de pasta cristalizada y preparación de núcleos.',
    ubicacion: 'Labranza',
    img: '/images/trabajos/real_tuf_die_espejo.jpg'
  },
  {
    id: 6,
    categoria: 'Laptops',
    titulo: 'Formateo y Puesta a Punto · Lenovo',
    detalle: 'Windows limpio, drivers oficiales y equipo listo para usar.',
    ubicacion: 'Labranza',
    img: '/images/trabajos/real_lenovo_terminado.jpg'
  }
]

export const WORK_PROCESS = [
  {
    num: '01',
    title: 'Contacto',
    desc: 'Nos escribes por WhatsApp o Instagram y coordinamos en Labranza.'
  },
  {
    num: '02',
    title: 'Revisión',
    desc: 'Diagnosticamos la falla real y te informamos el presupuesto antes de intervenir.'
  },
  {
    num: '03',
    title: 'Arreglo',
    desc: 'Ejecutamos la mantención o reparación con insumos de calidad y fotos del proceso.'
  },
  {
    num: '04',
    title: 'Entrega',
    desc: 'Probamos temperaturas y estabilidad para entregarte tu equipo funcionando al 100%.'
  }
]

export const FAQ_ITEMS = [
  {
    question: '¿Se pierden mis archivos al cambiar a un disco sólido (SSD)?',
    answer:
      'No. Si quieres que tu computador quede exactamente igual al anterior (mismos archivos, escritorio y programas), realizamos una clonación completa hacia el nuevo SSD. Si prefieres formatear desde cero, respaldamos tus archivos importantes antes.'
  },
  {
    question: '¿Cuándo necesita mantención mi consola, PC o notebook?',
    answer:
      'Cuando el ventilador suena muy fuerte, el equipo se calienta demasiado, bajan los FPS en juegos o se apaga solo. Eso indica polvo acumulado y pasta térmica seca.'
  },
  {
    question: '¿Qué pasa si no sé qué falla tiene mi equipo?',
    answer:
      'Realizamos una revisión completa en Labranza, detectamos el problema exacto y te explicamos las opciones de arreglo antes de realizar cualquier cobro.'
  },
  {
    question: '¿Entregan evidencia del trabajo realizado?',
    answer:
      'Sí, tomamos fotografías del antes y después interno de tu equipo para que veas con total transparencia cómo estaba y cómo quedó.'
  },
  {
    question: '¿Atienden todas las marcas y consolas?',
    answer:
      'Sí: PlayStation (PS4/PS5), Xbox, Nintendo Switch (incluyendo controles), PC de torre de oficina o gamer, y laptops de todas las marcas.'
  }
]
