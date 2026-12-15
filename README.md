# Tecno Albert Labranza — Sitio Web Corporativo

> Sitio web profesional desarrollado para **Tecno Albert Labranza**, servicio técnico especializado en diagnóstico, mantención térmica y reparación de **Consolas, PC de Torre y Laptops** en Labranza (Temuco, Región de la Araucanía, Chile).

🌐 **Demo en producción:** **[https://tecnoalbertlabranza.vercel.app/](https://tecnoalbertlabranza.vercel.app/)**

---

## Contexto del Proyecto

Este proyecto nació con el objetivo de dar a **Tecno Albert Labranza** una presencia web propia, rápida y confiable, reemplazando la dependencia exclusiva de redes sociales como carta de presentación y canalizando de forma directa las consultas de clientes hacia **WhatsApp** e **Instagram** (`@tecnoalbertlabranza`).

El diseño sigue una línea **editorial sobria y técnica** (paleta azul acero `#4A6578` / `#2A3B47` derivada del logotipo oficial, acentos dorados `#C9A96E` y tipografías `Cormorant Garamond` + `Jost`), priorizando la **experiencia móvil (*mobile-first*)**, tiempos de carga bajos y evidencia fotográfica real del taller.

---

## Funcionalidades Principales

- **Comparador Interactivo Antes / Después:** deslizador táctil y de escritorio para inspeccionar el estado real de limpieza interna, turbinas y pasta térmica en equipos atendidos.
- **Galería de Trabajos Previos con Lightbox:** cuadrícula con fotografías reales del taller y vista ampliada accesible (`Esc` / clic fuera / botón de cierre).
- **Catálogo de Servicios por Categoría:** selector interactivo por tipo de equipo (*Consolas*, *PC de Torre*, *Laptops*) con enlace directo desde la página de inicio (`/servicios?categoria=...`) y detalle de servicios frecuentes.
- **Franja Multimarca Responsiva:** soporte visual con logotipos vectoriales propios (`PlayStation`, `Xbox`, `Nintendo`, `ASUS`, `Lenovo`, `HP`, `Acer`, `MSI`, `Dell`, `AMD / Intel / NVIDIA`) y carrusel horizontal deslizable en móviles.
- **Canalización Directa a WhatsApp e Instagram:** botones contextuales con mensaje prearmado, botón flotante y formulario de consulta rápida en `/contacto` que redirige el caso armado directo a WhatsApp.
- **Preguntas Frecuentes y Mapa de Cobertura:** acordeón interactivo de dudas frecuentes y mapa embebido en la vista de contacto.

---

## Stack Tecnológico

| Área | Tecnología / Práctica |
| :--- | :--- |
| **Frontend** | React 18 (`react`, `react-dom`) |
| **Enrutamiento** | React Router DOM v6 (`BrowserRouter`, rutas dinámicas y *query params*) |
| **Build Tool** | Vite 5 |
| **Estilos y UI** | CSS3 con variables (`Custom Properties`), diseño responsivo, animaciones `IntersectionObserver` y soporte `prefers-reduced-motion` |
| **Despliegue y Seguridad** | Vercel (`vercel.json` con *rewrites* SPA, caché para `/assets/*` e `/images/*` y cabeceras HTTP de seguridad) |

---

## Estructura del Repositorio

```text
TecnoAlbertWeb/
├── README.md                     # Documentación principal del proyecto
├── CONTEXTO_PROYECTO.md          # Bitácora técnica e historial de arquitectura
└── frontend/                     # Aplicación React + Vite
    ├── index.html                # Documento base, favicon y metadatos Open Graph / Twitter
    ├── package.json              # Dependencias y scripts
    ├── vite.config.js            # Configuración de Vite
    ├── vercel.json               # Rewrites SPA + cabeceras de seguridad y caché
    ├── public/images/            # Logotipo oficial en HD y fotografías reales del taller
    └── src/
        ├── App.jsx               # Enrutador principal y gestión de títulos por ruta
        ├── data/siteData.js      # Datos centralizados del negocio, servicios, trabajos y FAQ
        ├── hooks/                # Hook useScrollReveal (IntersectionObserver)
        ├── components/           # Navbar, Hero, BeforeAfterSlider, WorksGallery, BrandStrip, etc.
        ├── pages/                # Home, Servicios, Trabajos, Nosotros, Contacto
        └── styles/global.css     # Sistema de diseño, layout y reglas responsivas
```

---

## Ejecución Local

Requisitos: **Node.js 18+** y **npm**.

```bash
# 1. Clonar el repositorio
git clone https://github.com/Tecnoalbertlabranza/TecnoAlbertWeb.git
cd TecnoAlbertWeb/frontend

# 2. Instalar dependencias
npm install

# 3. Levantar servidor de desarrollo
npm run dev

# 4. Compilar versión de producción
npm run build
```

---

## Despliegue y Seguridad en Producción

El sitio se encuentra desplegado en **Vercel** conectado a la rama `main`:
- **URL oficial:** [https://tecnoalbertlabranza.vercel.app/](https://tecnoalbertlabranza.vercel.app/)
- **Configuración:** *Root Directory* en `frontend`, *Framework Preset* `Vite` y `vercel.json` para resolver rutas SPA sin errores `404`.
- **Buenas prácticas aplicadas:** sitio estático sin credenciales expuestas, enlaces externos con `rel="noopener noreferrer"` y cabeceras HTTP de seguridad (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy` y `Permissions-Policy`).
