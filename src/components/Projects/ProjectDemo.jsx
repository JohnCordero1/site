import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import './ProjectDemo.css'

/**
 * Botón «Ver demo en línea» + ventana ampliada con la demo embebida.
 * Solo aparece si el proyecto tiene una demo publicada (demoType: 'github-pages').
 * Lo usan tanto las tarjetas de la Home como las de /projects.
 */
export default function ProjectDemo({ project }) {
  const [open, setOpen] = useState(false)
  const canEmbed = Boolean(project.demo && project.demoType === 'github-pages')

  // Mientras la ventana está abierta: Escape la cierra y se bloquea el scroll de fondo
  useEffect(() => {
    if (!open) return
    const onKeyDown = e => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('keydown', onKeyDown)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = prevOverflow
    }
  }, [open])

  if (!canEmbed) return null

  return (
    <>
      <div className="project-demo__toggle">
        <button
          type="button"
          className="project-demo__btn"
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
        >
          Ver demo en línea ↗
        </button>
      </div>

      {open && createPortal(
        <div
          className="demo-modal"
          role="dialog"
          aria-modal="true"
          aria-label={`Demo: ${project.title}`}
          onClick={() => setOpen(false)}
        >
          <div className="demo-modal__dialog" onClick={e => e.stopPropagation()}>
            <div className="demo-modal__bar">
              <span className="demo-modal__title">{project.title}</span>
              <span className="demo-modal__url">{project.demo}</span>
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="demo-modal__open"
              >
                Abrir en nueva pestaña ↗
              </a>
              <button
                type="button"
                className="demo-modal__close"
                onClick={() => setOpen(false)}
                aria-label="Cerrar demo"
                autoFocus
              >
                Cerrar
              </button>
            </div>
            <iframe
              src={project.demo}
              title={project.title}
              className="demo-modal__iframe"
            />
          </div>
        </div>,
        document.body
      )}
    </>
  )
}
