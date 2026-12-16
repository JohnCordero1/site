import { Link } from 'react-router-dom'
import { PROJECTS, PROJECTS_HOME_LIMIT } from '../../data/projects'
import ProjectCard from './ProjectCard'
import ProjectDemo from './ProjectDemo'
import './ProjectsSection.css'

export default function ProjectsSection() {
  // Home muestra los proyectos marcados con featured: true (hasta el límite).
  // Si ninguno está marcado, muestra los primeros de la lista.
  const featured  = PROJECTS.filter(project => project.featured)
  const visible   = (featured.length ? featured : PROJECTS).slice(0, PROJECTS_HOME_LIMIT)
  const hasMore   = PROJECTS.length > visible.length
  const remaining = PROJECTS.length - visible.length

  return (
    <section className="section" id="projects">
      <div className="container">

        <div className="section-header">
          <span className="section-label">Portafolio</span>
          <h2 className="section-title">
            Proyectos de <span>Data Science</span>
          </h2>
          <div className="section-divider" />
          <p className="section-subtitle">
            Aplicaciones de econometría, machine learning y visualización de datos a problemas económicos reales.
          </p>
        </div>

        <div className="projects__grid">
          {visible.map(project => (
            <div key={project.id} className="project-item">
              <ProjectCard project={project} />
              <ProjectDemo project={project} />
            </div>
          ))}
        </div>

        {/* Botón "Ver todos" si hay más de PROJECTS_HOME_LIMIT */}
        {hasMore && (
          <div className="section-more">
            <p className="section-more__text">
              Hay <strong>{remaining} proyectos más</strong> disponibles
            </p>
            <Link to="/projects" className="section-more__btn">
              Ver todos los proyectos →
            </Link>
          </div>
        )}

      </div>
    </section>
  )
}
