# Contexto del Proyecto — Tecno Albert Labranza (Web de Presentación)

## 1. Descripción General y Objetivo
**Tecno Albert Labranza** es un servicio técnico especializado ubicado en Labranza (Temuco, Región de la Araucanía), enfocado en la revisión, diagnóstico, mantenimiento y reparación integral de:
- **Consolas de Videojuegos** (PlayStation 4 / PlayStation 5, Xbox One / Series X|S, Nintendo Switch).
- **PC de Torre (Desktop / Gamer / Estaciones de Trabajo)**.
- **Laptops y Notebooks** (todas las marcas, equipos de estudio, oficina y gaming).

El objetivo de este proyecto es dotar a **Tecno Albert Labranza** de una **página web corporativa de presentación profesional**, reemplazando la dependencia exclusiva de Instagram como carta de presentación y canalizando de forma directa y confiable las consultas hacia **WhatsApp (`+56 9 3073 7118`)** y su perfil oficial de **Instagram (`@tecnoalbertlabranza`)**.

---

## 2. Datos Oficiales del Negocio
- **Nombre Comercial:** Tecno Albert — *Tu servicio técnico de Labranza*
- **Ubicación:** Labranza, Temuco, Región de la Araucanía, Chile
- **WhatsApp Oficial:** `+56 9 3073 7118` (`https://wa.me/56930737118`)
- **Instagram Oficial:** [@tecnoalbertlabranza](https://www.instagram.com/tecnoalbertlabranza/?hl=es)
- **Logo Oficial:** Extraído de `@tecnoalbertlabranza`, restaurado en alta definición y recortado con fondo transparente circular (`/images/logo_empresa.png`).

---

## 3. Referencia Visual y Sistema de Diseño
El frontend toma como base arquitectónica, tipográfica y de animaciones la página de referencia **https://constructora-page.vercel.app/**, evitando la estética genérica de plantillas hechas con IA y apostando por un diseño editorial sobrio, limpio y técnico:

### Tipografía
- **Títulos (`--font-display`):** `Cormorant Garamond` (pesos 300, 400, 600 + cursivas editoriales).
- **Cuerpo y UI (`--font-body`):** `Jost` (pesos 300, 400, 500, 600, tracking amplio en etiquetas `eyebrow` y botones).

### Paleta de Colores (Adaptada al Logo de Tecno Albert)
- **Azul Acero Principal (`--color-forest`):** `#4A6578` (inspirado directamente en el círculo azul acero `#617788` del logo oficial de Tecno Albert).
- **Azul Acero Oscuro (`--color-forest-dk`):** `#2A3B47` (fondos de secciones destacadas y banners CTA).
- **Acento Ámbar / Dorado Técnico (`--color-gold`):** `#C9A96E` (detalles de línea, etiquetas superiores y acentos en el logo).
- **Fondos Claros Editoriales:** Perla (`#FAF9F7`), Humo (`#F5F3EF`) y Niebla para bordes finos de 1–2px (`#E8E4DD`).
- **Fondos Oscuros:** Carbón (`#141414`) y Tinta (`#1E1E1E`).

---

## 4. Estructura del Frontend (`frontend/`)

```text
PaginaTecnoAlbert/
├── CONTEXTO_PROYECTO.md          # Este documento de contexto e historial de decisiones
└── frontend/                     # Aplicación React + Vite + React Router
    ├── index.html                # HTML raíz con favicon del logo, metadatos OG/Twitter y título oficial
    ├── package.json              # Dependencias y scripts de desarrollo/build
    ├── vite.config.js            # Configuración de Vite
    ├── vercel.json               # Rewrites SPA para React Router y headers de caché en Vercel
    ├── .gitignore                # Exclusiones de node_modules, dist, logs y archivos locales
    ├── public/
    │   └── images/
    │       ├── logo_empresa.png              # Logo circular transparente (alta resolución)
    │       ├── logo_instagram_original.jpg   # Logo extraído originalmente de Instagram
    │       └── trabajos/                     # Fotografías reales tomadas en el taller de Tecno Albert
    │           ├── antes_placa_tuf.jpg       # Antes (polvo en ambas turbinas FCN y placa ASUS TUF)
    │           ├── despues_placa_tuf.jpg     # Después (alineada píxel a píxel, turbinas y heatpipes limpios)
    │           ├── antes_pasta_tuf.jpg       # Antes (pasta térmica seca sobre CPU y GPU)
    │           ├── despues_pasta_tuf.jpg     # Después (compuesto térmico renovado)
    │           ├── antes_turbina_tuf.jpg     # Antes (turbina FCN con anillo de pelusa compactada)
    │           ├── despues_turbina_tuf.jpg   # Después (turbina FCN y radiador de cobre limpios)
    │           ├── real_tuf_abierto_limpio.jpg
    │           ├── real_tuf_die_espejo.jpg
    │           ├── real_tuf_disipadores.jpg
    │           ├── real_tuf_terminado.jpg
    │           ├── real_lenovo_instalacion.jpg
    │           └── real_lenovo_terminado.jpg
    └── src/
        ├── main.jsx                  # Punto de entrada de React
        ├── App.jsx                   # Enrutador principal (Inicio, Servicios, Trabajos, Nosotros, Contacto)
        ├── styles/
        │   └── global.css            # Variables CSS, tipografías, reset, clases .reveal y estilos modulares
        ├── hooks/
        │   └── useScrollReveal.js    # Hook IntersectionObserver idéntico a la web de referencia
        ├── data/
        │   └── siteData.js           # Datos centralizados (WhatsApp, Instagram, marcas, antes/después, FAQ, trabajos)
        ├── components/
        │   ├── Navbar.jsx            # Barra de navegación con logo oficial y menú móvil
        │   ├── Hero.jsx              # Banner Hero con parallax y animación palabra por palabra
        │   ├── BrandStrip.jsx        # Franja multimarca (PlayStation, Xbox, Nintendo, ASUS, Lenovo, HP, Acer, MSI, Dell, etc.)
        │   ├── ServiceIcons.jsx      # Iconografía/logos vectoriales para cada servicio técnico
        │   ├── BeforeAfterSlider.jsx # Comparador interactivo Antes/Después con fotos reales de taller
        │   ├── FaqSection.jsx        # Acordeón de Preguntas Frecuentes (clonación SSD sin perder datos, síntomas, etc.)
        │   ├── LocationMap.jsx       # Mapa de ubicación y cobertura en Labranza (Temuco)
        │   ├── WhatsAppFloat.jsx     # Botón flotante con pulso hacia +56930737118
        │   └── Footer.jsx            # Pie de página con identidad y enlaces directos
        └── pages/
            ├── Home.jsx              # Presentación, Franja Multimarca, 3 Líneas, Servicios Básicos con logos, Antes/Después, Trabajos Reales, Proceso, FAQ y Mapa
            ├── Servicios.jsx         # Pestañas interactivas por equipo + Todos los servicios con logos
            ├── Trabajos.jsx          # Comparador Antes/Después + Galería de fotos reales de taller
            ├── Nosotros.jsx          # Esencia de Tecno Albert en Labranza, valores y compromiso
            └── Contacto.jsx          # Tarjetas a WhatsApp (+56930737118) e Instagram, formulario directo a WhatsApp y Mapa
```
