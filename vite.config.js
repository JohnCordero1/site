import { copyFileSync, existsSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// En GitHub Actions, GITHUB_REPOSITORY llega como "usuario/repo".
//   - Repo "usuario.github.io" (sitio de usuario) → se sirve en la raíz: "/"
//   - Cualquier otro repo (sitio de proyecto)     → se sirve en /repo/
// En local, Netlify o cualquier otro host, base se queda en "/".
const repo = (process.env.GITHUB_REPOSITORY || '').split('/')[1] || ''
const isUserSite = !repo || repo.toLowerCase().endsWith('.github.io')
const base = process.env.GITHUB_ACTIONS && !isUserSite ? `/${repo}/` : '/'

// GitHub Pages no lee public/_redirects. Para que las rutas profundas
// (/blog/slug, /projects, …) funcionen al recargar, copiamos index.html
// como 404.html (GitHub lo sirve para cualquier ruta desconocida y React
// Router resuelve la ruta). .nojekyll evita que Jekyll procese el sitio.
function githubPagesExtras() {
  let outDir = 'dist'
  return {
    name: 'github-pages-extras',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      const index = resolve(outDir, 'index.html')
      if (!existsSync(index)) return
      copyFileSync(index, resolve(outDir, '404.html'))
      writeFileSync(resolve(outDir, '.nojekyll'), '')
    },
  }
}

export default defineConfig({
  base,
  plugins: [react(), githubPagesExtras()],
  assetsInclude: ['**/*.md'],
})
