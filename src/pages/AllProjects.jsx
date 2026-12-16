import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PROJECTS } from '../data/projects'
import ProjectCard from '../components/Projects/ProjectCard'
import ProjectDemo from '../components/Projects/ProjectDemo'
import './AllProjects.css'

// Extrae todos los tags únicos de los proyectos
const ALL_TAGS = ['Todos', ...new Set(PROJECTS.flatMap(p => p.tags))]

export default function AllProjects() {
  const [activeTag, setActiveTag] = useState('Todos')

  const filtered = activeTag === 'Todos'
    ? PROJECTS
    : PROJECTS.filter(p => p.tags.includes(activeTag))

  return (
    <div className="all-projects-page">
      <div className="container">

        {/* Breadcrumb */}
        <div className="all-projects__breadcrumb">
          <Link to="/">Inicio</Link>
          <span>›</span>
          <span>Proyectos</span>
        </div>

        {/* Header */}
        <div className="all-projects__header">
          <span className="section-label">Portafolio completo</span>
          <h1 className="all-projects__title">
            Todos los <span>proyectos</span>
          </h1>
          <div className="section-divider" />
          <p className="all-projects__subtitle">
            {PROJECTS.length} proyectos · Ciencia de datos aplicada a economía
          </p>
        </div>

        {/* Filtros por tag */}
        <div className="all-projects__filters">
          {ALL_TAGS.map(tag => (
            <button
              key={tag}
              className={`all-projects__filter-btn ${activeTag === tag ? 'active' : ''}`}
              onClick={() => setActiveTag(tag)}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Contador de resultados */}
        <p className="all-projects__count">
          Mostrando <strong>{filtered.length}</strong> proyecto{filtered.length !== 1 ? 's' : ''}
          {activeTag !== 'Todos' && <> con tag <strong>{activeTag}</strong></>}
        </p>

        {/* Grid de proyectos */}
        <div className="all-projects__grid">
          {filtered.map(project => (
            <div key={project.id} className="project-item">
              <ProjectCard project={project} showLong />
              <ProjectDemo project={project} />
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="all-projects__empty">
            <p>No hay proyectos con el tag <strong>{activeTag}</strong></p>
            <button onClick={() => setActiveTag('Todos')}>Ver todos</button>
          </div>
        )}

      </div>
    </div>
  )
}
