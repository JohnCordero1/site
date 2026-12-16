import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useActiveSection } from '../hooks/useActiveSection'
import { asset } from '../utils/asset'
import './Navbar.css'

const NAV_LINKS = [
  { label: 'Perfil',         href: '/#perfil' },
  { label: 'Proyectos',      href: '/#projects', page: '/projects' },
  { label: 'Investigación',  href: '/#research' },
  { label: 'Recursos',       href: '/#resources', page: '/resources' },
  { label: 'Blog',           href: '/blog' },
]

// Ids de las secciones de la portada (para resaltar la sección visible)
const SECTION_IDS = NAV_LINKS
  .filter(l => l.href.startsWith('/#'))
  .map(l => l.href.slice(2))

export default function Navbar() {
  const [scrolled,   setScrolled]   = useState(false)
  const [menuOpen,   setMenuOpen]   = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // El nav resalta la sección visible (lógica compartida: hooks/useActiveSection)
  const activeSection = useActiveSection(SECTION_IDS, pathname)

  // Resalta también las páginas completas de Proyectos y Recursos
  const isLinkActive = (link) => {
    if (link.page && pathname === link.page) return true
    if (link.href.startsWith('/#')) return activeSection === link.href.slice(2)
    return pathname.startsWith(link.href)
  }

  // Cierra el menú al cambiar de ruta
  useEffect(() => { setMenuOpen(false) }, [pathname])

  const handleNavClick = (href) => {
    setMenuOpen(false)
    if (href.startsWith('/#')) {
      const id = href.replace('/#', '')
      if (pathname !== '/') {
        window.location.href = asset(href)
      } else {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">

        {/* Logo / Nombre */}
        <Link to="/" className="navbar__logo">
          <span className="navbar__logo-initials">JC</span>
          <span className="navbar__logo-name">John Cordero</span>
        </Link>

        {/* Links desktop */}
        <nav className="navbar__links">
          {NAV_LINKS.map(link => (
            link.href.startsWith('/#') ? (
              <button
                key={link.href}
                className={`navbar__link ${isLinkActive(link) ? 'navbar__link--active' : ''}`}
                onClick={() => handleNavClick(link.href)}
              >
                {link.label}
              </button>
            ) : (
              <Link
                key={link.href}
                to={link.href}
                className={`navbar__link ${isLinkActive(link) ? 'navbar__link--active' : ''}`}
              >
                {link.label}
              </Link>
            )
          ))}
        </nav>

        {/* CTA CV */}
        <a
          href={asset('/cv.pdf')}
          target="_blank"
          rel="noopener noreferrer"
          className="navbar__cv-btn"
        >
          Ver CV
        </a>

        {/* Hamburger mobile */}
        <button
          className={`navbar__hamburger ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(prev => !prev)}
          aria-label="Abrir menú"
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Menú mobile */}
      <div className={`navbar__mobile-menu ${menuOpen ? 'navbar__mobile-menu--open' : ''}`}>
        {NAV_LINKS.map(link => (
          link.href.startsWith('/#') ? (
            <button
              key={link.href}
              className={`navbar__mobile-link ${isLinkActive(link) ? 'navbar__mobile-link--active' : ''}`}
              onClick={() => handleNavClick(link.href)}
            >
              {link.label}
            </button>
          ) : (
            <Link
              key={link.href}
              to={link.href}
              className={`navbar__mobile-link ${isLinkActive(link) ? 'navbar__mobile-link--active' : ''}`}
            >
              {link.label}
            </Link>
          )
        ))}
        <a
          href={asset('/cv.pdf')}
          target="_blank"
          rel="noopener noreferrer"
          className="navbar__mobile-cv"
        >
          Ver CV ↗
        </a>
      </div>
    </header>
  )
}
