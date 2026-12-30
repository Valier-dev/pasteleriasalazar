# Pastelería Salazar Cancún — Sitio Web

Sitio web estático minimalista y editorial para Pastelería Salazar Cancún, listo para desplegar en **GitHub Pages**.

## Estructura de archivos

- `index.html` — Portada, colecciones, especiales del mes, eventos y sucursales.
- `catalogo.html` — Catálogo organizado por líneas (Cumpleaños, Eventos, Individuales y Postres).
- `novedades.html` — Creaciones de temporada.
- `nosotros.html` — Historia y filosofía de la pastelería.
- `sucursales.html` — Direcciones, horarios y enlaces a Google Maps.
- `preguntas.html` — Preguntas frecuentes en acordeón minimalista.
- `components.js` — Navegación compartida y pie de página para todas las páginas.
- `styles.css` — Hoja de estilos única, responsiva y compatible con modo claro/oscuro.

La navegación y el pie se mantienen en `components.js`; al actualizar ese archivo, los cambios se reflejan en todas las páginas.

## Qué agregar antes de publicar en GitHub

1. Coloca tu archivo `logo.png` en la raíz del repositorio (junto a `index.html`).
2. Conserva tu carpeta `fotos/` con las imágenes existentes (`portada.jpg`, `cumpleanos.jpg`, `mes-1.jpg`, etc.).
3. Reemplaza los nombres genéricos (`Cumpleaños 01`, `Especial 01`, etc.) por los nombres reales de tus pasteles.

## Cómo publicar en GitHub Pages

1. Sube todos los archivos a la rama `main` de tu repositorio.
2. Ve a **Settings → Pages**.
3. En **Source**, selecciona **Deploy from a branch**, elige `main` y `/ (root)`.
4. Guarda los cambios; en unos minutos el sitio estará activo.
