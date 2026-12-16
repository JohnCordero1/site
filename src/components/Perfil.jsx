import { useState } from 'react'
import { useCopyToClipboard } from '../hooks/useCopyToClipboard'
import { ABOUT } from '../data/about'
import AboutMore from './AboutMore'
import { asset } from '../utils/asset'
import './Perfil.css'

const IconGithub = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
  </svg>
)

const IconLinkedin = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
)

const IconMail = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2"/>
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
  </svg>
)

const IconDownload = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <polyline points="7 10 12 15 17 10"/>
    <line x1="12" y1="15" x2="12" y2="3"/>
  </svg>
)

const IconChevron = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 12 15 18 9"/>
  </svg>
)

const PROFILE = {
  name:     'John Cordero',
  title:    'Economist & Data Science',
  email:    'johncordero.v@gmail.com',
  github:   'https://github.com/JohnCordero1',
  linkedin: 'https://www.linkedin.com/in/john-corderov/',
  cvPath:   '/cv.pdf',
}

export default function Perfil() {
  const { copied, copy } = useCopyToClipboard()
  const [moreOpen, setMoreOpen] = useState(false)

  return (
    <section className="perfil" id="perfil">
      <div className="container">

        <div className="perfil__inner">

          {/* ── Izquierda: nombre, enlaces y "Más sobre mí" ── */}
          <div className="perfil__head">
            <p className="perfil__kicker">{PROFILE.title}</p>

            <h1 className="perfil__name">{PROFILE.name}</h1>

            <div className="perfil__actions">
              <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="btn-outline" title="GitHub">
                <IconGithub /> GitHub
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="btn-outline" title="LinkedIn">
                <IconLinkedin /> LinkedIn
              </a>
              <button className="btn-outline" onClick={() => copy(PROFILE.email)} title={copied ? 'Copiado' : 'Copiar email'}>
                <IconMail /> {copied ? 'Copiado' : 'Email'}
              </button>
              <a href={asset(PROFILE.cvPath)} target="_blank" rel="noopener noreferrer" className="btn-solid" title="Descargar CV">
                <IconDownload /> CV
              </a>
            </div>

            <button
              className="perfil__more-btn"
              onClick={() => setMoreOpen(open => !open)}
              aria-expanded={moreOpen}
              aria-controls="about-more"
            >
              {moreOpen ? 'Menos sobre mí' : 'Más sobre mí'}
              <span className={`perfil__more-icon ${moreOpen ? 'perfil__more-icon--open' : ''}`}>
                <IconChevron />
              </span>
            </button>
          </div>

          {/* ── Derecha: perfil desarrollado ── */}
          <div className="perfil__bio">
            <span className="perfil__bio-label">Perfil</span>
            {ABOUT.profile.map((paragraph, i) => (
              <p key={i} className="perfil__profile-paragraph">{paragraph}</p>
            ))}
          </div>

        </div>

        {/* ── Panel desplegable: bio ampliada, intereses y logros ── */}
        {moreOpen && <AboutMore id="about-more" />}

      </div>
    </section>
  )
}
