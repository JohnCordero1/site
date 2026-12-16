import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import ScrollToTop from './components/ScrollToTop'
import Footer from './components/Footer'
import Home from './pages/Home'
import AllProjects from './pages/AllProjects'
import AllResources from './pages/AllResources'
import BlogPage from './pages/BlogPage'
import './styles/globals.css'

// El post carga bajo demanda: así KaTeX (fórmulas) solo se descarga al abrir un post
const BlogPost = lazy(() => import('./pages/BlogPost'))

// Si el sitio vive en un subdirectorio (GitHub Pages de proyecto: /repo/),
// React Router necesita ese prefijo para reconocer las rutas.
const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/'

export default function App() {
  return (
    <BrowserRouter basename={basename}>
      <ScrollToTop />
      <Navbar />
      <main>
        <Suspense fallback={null}>
          <Routes>
            <Route path="/"              element={<Home />} />
            <Route path="/projects"      element={<AllProjects />} />
            <Route path="/resources"     element={<AllResources />} />
            {/* Antigua página de documentos: ahora vive dentro de Recursos */}
            <Route path="/documents"     element={<Navigate to="/resources" replace />} />
            <Route path="/blog"          element={<BlogPage />} />
            <Route path="/blog/:slug"    element={<BlogPost />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </BrowserRouter>
  )
}
