import { useState } from 'react'
import { Link } from 'react-router-dom'
import { getAllPosts } from '../blog/posts'
import BlogCard from '../components/Blog/BlogCard'
import './BlogPage.css'

const ALL_TAGS = (posts) => [
  'Todos',
  ...new Set(posts.flatMap(p => p.tags || []))
]

export default function BlogPage() {
  const posts  = getAllPosts()
  const tags   = ALL_TAGS(posts)
  const [active, setActive] = useState('Todos')

  const filtered = active === 'Todos'
    ? posts
    : posts.filter(p => p.tags?.includes(active))

  return (
    <div className="blog-page">
      <div className="container">

        <div className="blog-page__breadcrumb">
          <Link to="/">Inicio</Link>
          <span>›</span>
          <span>Blog</span>
        </div>

        <div className="blog-page__header">
          <span className="section-label">Notas personales</span>
          <h1 className="blog-page__title">
            Blog de <span>Econometría</span>
          </h1>
          <div className="section-divider" />
          <p className="blog-page__subtitle">
            Explicaciones de conceptos econométricos, tutoriales de R y Python,
            y reflexiones sobre datos económicos. Todo escrito para ser práctico y directo.
          </p>
        </div>

        <div className="blog-page__filters">
          {tags.map(tag => (
            <button
              key={tag}
              className={`blog-page__filter-btn ${active === tag ? 'active' : ''}`}
              onClick={() => setActive(tag)}
            >
              {tag}
            </button>
          ))}
        </div>

        <p className="blog-page__count">
          {filtered.length} post{filtered.length !== 1 ? 's' : ''}
          {active !== 'Todos' && <> sobre <strong>{active}</strong></>}
        </p>

        <div className="blog-page__grid">
          {filtered.map((post, i) => (
            <BlogCard key={post.slug} post={post} featured={i === 0 && active === 'Todos'} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="blog-page__empty">
            <p>No hay posts con el tag <strong>{active}</strong></p>
            <button onClick={() => setActive('Todos')}>Ver todos</button>
          </div>
        )}

      </div>
    </div>
  )
}
