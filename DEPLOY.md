# Publicar Hotel Valle Colorado en internet

El sitio es una app **Vite + React**. Se genera una carpeta `dist/` lista para subir a cualquier hosting.

## Opción recomendada: Vercel (gratis)

1. Creá una cuenta en [vercel.com](https://vercel.com)
2. Subí el proyecto a GitHub (ver abajo)
3. En Vercel: **Add New Project** → importá el repositorio
4. Vercel detecta Vite automáticamente. Dejá:
   - Build: `npm run build`
   - Output: `dist`
5. Clic en **Deploy**

Tu sitio quedará en una URL tipo: `https://hotel-vallecolorado.vercel.app`

### Dominio propio (ej. hotelvallecolorado.com.ar)

En Vercel → Project → **Settings** → **Domains** → agregá tu dominio y seguí las instrucciones DNS.

---

## Opción 2: Netlify (gratis)

1. [netlify.com](https://www.netlify.com) → **Add new site** → **Import from Git**
2. O arrastrá la carpeta `dist/` en **Deploy manually** (después de `npm run build`)

El archivo `netlify.toml` ya está configurado.

---

## Opción 3: Hosting tradicional (cPanel / DonWeb / etc.)

En tu PC:

```bash
npm run build
```

Subí **todo el contenido** de la carpeta `dist/` a `public_html` (o `www`) del hosting.

Si el hosting usa Apache, el archivo `public/_redirects` no aplica; usá `.htaccess`:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

---

## Subir código a GitHub (para Vercel/Netlify)

```bash
cd hotel-vallecolorado
git init
git add .
git commit -m "Sitio Hotel Valle Colorado listo para producción"
```

Creá un repo vacío en GitHub y luego:

```bash
git remote add origin https://github.com/TU_USUARIO/hotel-vallecolorado.git
git branch -M main
git push -u origin main
```

---

## Desplegar desde la terminal (Vercel CLI)

```bash
npm install -g vercel
vercel login
vercel --prod
```

---

## Antes de publicar

Revisá en `src/config/siteConfig.js`:

- Teléfono/WhatsApp principal: `380 444-8511`
- WhatsApp secundario: `5493804263077`
- Email: `vallecolorado_info@yahoo.com.ar`
- Teléfono y email
- Dirección y mapa
- Redes sociales
