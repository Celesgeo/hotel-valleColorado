# Hotel Valle Colorado — Sitio web boutique

Sitio web premium para **Hotel Valle Colorado**, Villa Unión, La Rioja, Argentina.  
React + Vite + Tailwind CSS + Framer Motion.

## Inicio rápido

```bash
npm install
npm run dev
```

Abrí [http://localhost:5173](http://localhost:5173)

## Producción

```bash
npm run build
npm run preview
```

## Personalizar contenido

**Todo el contenido editable está en un solo archivo:**

`src/config/siteConfig.js`

| Qué cambiar | Dónde |
|-------------|--------|
| Teléfono, email, WhatsApp | `contact` |
| Redes sociales | `social` |
| Textos del hero | `hero` |
| Habitaciones y precios | `rooms` |
| Galería | `gallery.images` |
| Destinos cercanos | `destinations` |
| Testimonios | `testimonials` |
| Mapa | `address.mapsEmbed` |
| Logo | `brand.logo` + `useTextLogo: false` |

## Imágenes

Colocá tus archivos en `public/images/`:

- `hero-hotel.jpg` — Hero y fondos (reemplazar la foto actual)
- `logo.png` — Logo del navbar
- Fotos de habitaciones y galería (actualizar rutas en `siteConfig.js`)

## Estructura

```
src/
├── config/siteConfig.js    ← Configuración central
├── components/             ← Secciones de la página
├── hooks/
└── utils/whatsapp.js
```

## Sin login

Las reservas redirigen a **WhatsApp** con fechas y huéspedes precargados desde la barra de búsqueda.
