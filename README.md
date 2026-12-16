# Portafolio — Data Scientist & Economista

Sitio web personal construido con **React + Vite**.

> **Diseño (edición "editorial académica"):** paleta tinta/papel con un acento azul
> (#1f3a5f) usado en enlaces, hover, foco y en las palabras destacadas de los títulos,
> tipografía *Source Serif 4* (titulares y cuerpo) + *Inter* (UI) + *JetBrains Mono*
> (código), bordes finos, sin sombras.

---

## 🚀 CÓMO CORRER EL PROYECTO (paso a paso)

### Paso 1 — Descomprime el ZIP

Descomprime `portfolio-parte4.zip` donde quieras en tu computadora.
Por ejemplo, en tu carpeta de Documentos. Quedará una carpeta llamada `portfolio/`.

### Paso 2 — Abre la terminal en esa carpeta

**En Windows:**
- Entra a la carpeta `portfolio/`
- Haz clic derecho dentro de la carpeta (en espacio vacío)
- Selecciona "Abrir en Terminal" (o "Open in Terminal")

**En Mac:**
- Abre la aplicación "Terminal"
- Escribe `cd ` (con espacio al final), luego arrastra la carpeta `portfolio/` a la terminal
- Presiona Enter

### Paso 3 — Instala las dependencias (solo la PRIMERA vez)

```bash
npm install
```

Esto descarga todas las librerías del proyecto. Puede tardar 1-2 minutos.
Verás que aparece una carpeta `node_modules/` — eso es normal, no la toques.

### Paso 4 — Corre el servidor local

```bash
npm run dev
```

Verás algo como:
```
  VITE v5.x.x  ready in 300ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### Paso 5 — Abre en el navegador

Abre tu navegador y ve a: **http://localhost:5173**

¡Tu portafolio ya está corriendo localmente!

Para detenerlo, presiona `Ctrl + C` en la terminal.

---

## ✏️ CÓMO PERSONALIZAR (los archivos que debes editar)

### Tu información personal
```
src/components/Perfil.jsx     → Nombre, título y links sociales
src/data/about.js             → Texto del perfil, bio, intereses y herramientas
```

### Tu CV
- Coloca tu archivo en: `public/cv.pdf`

### Recursos (descargas y enlaces)
La sección **Recursos** reúne el material reutilizable en dos grupos:

**Descargas** (archivos propios)
1. Coloca el archivo en: `public/docs/` (ej: `public/docs/mi-paper.pdf`).
2. Añade una entrada en `src/data/documents.js` con: `title`, `description`, `type`, `file`, `year`, `tags`.
3. El formato (PDF, RMD, IPYNB…) se deduce del archivo y se muestra una sola vez; en `type` basta con indicar qué es (Tesis, Guía, Plantilla, Notebook).
4. La Home muestra las **3 primeras descargas**; el resto aparece en `/resources`.
5. Si el archivo todavía no existe en `public/docs/`, la fila se muestra como «Próximamente» (no se rompe nada).

**Enlaces de código** (scripts, notebooks y plantillas externas)
- Se agrupan por categoría en `src/data/resources.js`.
- Marca con `featured: true` los que quieran destacar en la Home (máximo 3).
- Todos los enlaces aparecen en `/resources`, con filtros por tipo y categoría.

> Los papers y tesis con DOI o PDF van en **Investigación** (`src/data/research.js`), no en Recursos.

### Los datos de cada sección
Todos los datos están en `src/data/`. Solo edita estos archivos:

| Archivo | Sección |
|---|---|
| `src/data/about.js` | Perfil, bio ampliada, intereses y herramientas |
| `src/data/projects.js` | Proyectos de Data Science |
| `src/data/research.js` | Investigaciones y publicaciones |
| `src/data/documents.js` | Recursos → Descargas |
| `src/data/resources.js` | Recursos → Enlaces |
| `src/data/library.js` | Une ambas fuentes para mostrarlas juntas |

### Textos de encabezados y subtítulos (están en los componentes)

Los títulos, etiquetas y subtítulos de cada sección no están en `src/data/`: viven directamente en el componente que la dibuja. Cambia solo el texto entre etiquetas; conserva las clases (`className`) y las etiquetas `<span>`.

| Dónde se ve | Archivo |
|---|---|
| Menú superior (`NAV_LINKS`: etiquetas y rutas) | `src/components/Navbar.jsx` |
| Perfil: nombre, cargo, email y redes (`PROFILE`) | `src/components/Perfil.jsx` |
| Perfil: textos, intereses y herramientas | `src/data/about.js` |
| Perfil → «Más sobre mí»: etiquetas | `src/components/AboutMore.jsx` |
| Perfil → Logros: encabezado y subtítulo | `src/components/Awards.jsx` |
| Home → Proyectos: etiqueta, título y subtítulo | `src/components/Projects/ProjectsSection.jsx` |
| `/projects` → encabezado y subtítulo | `src/pages/AllProjects.jsx` |
| Home → Investigación: etiqueta, título, subtítulo y «Palabras clave:» | `src/components/Research.jsx` |
| Home → Recursos: etiqueta, título, subtítulo y bloques | `src/components/Resources.jsx` |
| `/resources` → encabezado, subtítulo y filtros | `src/pages/AllResources.jsx` |
| Home → Blog: etiqueta, título y subtítulo | `src/components/Blog/BlogPreview.jsx` |
| `/blog` → encabezado y subtítulo | `src/pages/BlogPage.jsx` |
| Blog → cada post | `src/blog/posts/*.md` |
| Pie de página (`Footer`) | `src/components/Footer.jsx` |

### Agregar un post al blog
1. Crea un archivo `.md` en `src/blog/posts/`
2. Usa este formato al inicio del archivo:

```markdown
---
title: "Título de tu post"
date: "2024-04-01"
description: "Descripción corta que aparece en la tarjeta."
tags: ["R", "Econometría", "OLS"]
readTime: 8
---

# Tu contenido aquí en Markdown

```r
# Código R de ejemplo
modelo <- lm(y ~ x, data = datos)
```
```

- Puedes escribir fórmulas en LaTeX: `$...$` en línea (ej. `$\alpha_i$`) y `$$...$$` en bloque; se renderizan con KaTeX.
- El código en línea va entre comillas invertidas (`` `código` ``) y los bloques con tres comillas invertidas y el lenguaje (```` ```r ````).

### Agregar un post en PDF al blog
1. Copia el PDF a `public/docs/` (sin espacios ni tildes en el nombre; ej. `public/docs/producto-potencial.pdf`).
2. Crea un `.md` en `src/blog/posts/` (el nombre del archivo será la URL) con un campo `pdf`:

```markdown
---
title: "Producto potencial y ciclos económicos en Bolivia"
date: "2026-05-10"
description: "Resumen que aparece en la tarjeta y bajo el título."
tags: ["Macroeconomía", "SVAR"]
readTime: 12
pdf: "/docs/producto-potencial.pdf"
---
```

- El PDF se muestra incrustado en `/blog/<slug>` con el visor del navegador (páginas, zoom, búsqueda) y botones para abrirlo en pestaña nueva o descargarlo.
- Si quieres, escribe además una introducción en Markdown después del encabezado: se mostrará arriba del visor. Sin texto, el post es solo el PDF.
- En la tarjeta del blog aparece la etiqueta «PDF». No subas `.Rmd` directamente: conviértelo antes o publícalo como descarga en Recursos.

### Destacar proyectos en la Home
- La Home muestra hasta **3 proyectos** marcados con `featured: true` en `src/data/projects.js`, respetando el orden de la lista.
- Si ninguno está marcado, muestra los 3 primeros.
- El resto aparece en `/projects` (botón «Ver todos»).
- Para la imagen, colócala en `public/images/projects/` y escribe la ruta con el **nombre exacto** del archivo (mayúsculas incluidas): `image: '/images/projects/mi-dashboard.png'`.

### Agregar un proyecto con dashboard de GitHub Pages
En `src/data/projects.js` agrega:
```js
{
  id: 7,
  title:       'Nombre del dashboard',
  description: 'Descripción del proyecto.',
  ...
  demo:     'https://tuuser.github.io/tu-repo',
  demoType: 'github-pages',   // activa el botón «Ver demo en línea» y el iframe embebido
}
```
- Con `demo` + `demoType: 'github-pages'`, la tarjeta muestra **«Ver demo en línea ↗»**, que abre el dashboard en una ventana ampliada. Funciona igual en la Home y en `/projects`.
- Si el proyecto no tiene demo publicada, deja `demo: null` y `demoType: null` (el botón no aparece).

---

## 🌐 CÓMO SUBIR A INTERNET (Netlify o GitHub Pages)

### Paso 1 — Genera el build de producción
```bash
npm run build
```
Crea una carpeta `dist/` con todos los archivos estáticos. Incluye `_redirects`, que permite recargar `/projects`, `/resources` o un post del blog sin errores 404 en Netlify, y redirige la antigua `/documents` hacia `/resources`. También genera `404.html` y `.nojekyll` para GitHub Pages.

### Opción A — Netlify (sin cuenta de GitHub)
1. Ve a [netlify.com](https://netlify.com) y crea una cuenta gratuita
2. En el dashboard, arrastra y suelta la carpeta `dist/` directamente (Netlify Drop)
3. Netlify te da una URL como `nombre-aleatorio.netlify.app`
4. En Settings puedes cambiarla a `tunombre.netlify.app` (gratis)

### Opción B — GitHub Pages (con GitHub Actions)
1. Sube el proyecto (código fuente, **no** `dist/` ni `node_modules/`) a un repositorio público de GitHub.
2. En el repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Haz push a `main` o `master`. El workflow `.github/workflows/deploy.yml` ejecuta `npm ci`, `npm run build` y publica `dist/`.
4. Tu URL será:
   - `https://TU-USUARIO.github.io/` si el repo se llama `TU-USUARIO.github.io`.
   - `https://TU-USUARIO.github.io/NOMBRE-REPO/` para cualquier otro nombre de repo.
5. No tienes que tocar `base` ni las rutas: `vite.config.js` detecta el repo en Actions y `src/utils/asset.js` antepone el prefijo a los archivos de `public/` (`docs`, `images`, `cv.pdf`, `research`). Las rutas profundas (`/blog/slug`, `/projects`) funcionan gracias a que el build copia `index.html` como `404.html`.

> **Qué se publica:** todo lo que esté en `public/` (CV, PDFs, notebooks, imágenes) se sirve en el sitio y, con GitHub Pages, también queda en el repositorio. No pongas ahí documentos con datos que no quieras hacer públicos. En GitHub Pages el CV debe estar en `public/cv.pdf` para que el botón funcione; si prefieres que no quede en el repo, usa Netlify Drop (subes `dist/` manualmente) o enlaza el CV desde un servicio externo. El `.gitignore` ya excluye `node_modules/`, `dist/`, `.env*` y copias `_backup*/`.

### Dominio personalizado (opcional, ~$10/año)
1. Compra un dominio en [Namecheap](https://namecheap.com) (ej: `juangarcia.com`)
2. En Netlify: Settings → Domain Management → Add custom domain; en GitHub: Settings → Pages → Custom domain
3. Sigue las instrucciones para apuntar el DNS

---

## 📁 Estructura del proyecto
```
portfolio/
├── public/
│   ├── images/         ← Fotos de proyectos y de logros (images/awards)
│   ├── docs/           ← Documentos descargables (PDF, notebooks, plantillas)
│   ├── research/       ← PDFs de papers y tesis
│   ├── cv.pdf          ← Tu CV
│   ├── _redirects      ← Rutas del SPA para Netlify
│   └── favicon.svg
├── .github/workflows/  ← deploy.yml: publicación automática en GitHub Pages
├── src/
│   ├── blog/
│   │   ├── posts/      ← Archivos .md del blog
│   │   └── posts.js    ← Sistema que lee los .md
│   ├── components/     ← Componentes React
│   ├── data/           ← Archivos .js con tu contenido
│   ├── pages/          ← Páginas (Home, Recursos, Blog, Proyectos)
│   ├── styles/         ← CSS global y variables de color
│   └── utils/          ← asset.js (prefijo base para archivos de public/)
└── package.json
```
