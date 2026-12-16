import { Link } from 'react-router-dom'
import { getAllPosts } from '../../blog/posts'
import BlogCard from './BlogCard'
import './BlogPreview.css'

export default function BlogPreview() {
  const posts = getAllPosts().slice(0, 3) // últimos 3 posts en Home

  return (
    <section className="section" id="blog">
      <div className="container">

        <div className="section-header">
          <span className="section-label">Escritura</span>
          <h2 className="section-title">
            Blog de <span>Econometría</span>
          </h2>
          <div className="section-divider" />
          <p className="section-subtitle">
            Notas personales sobre econometría, programación estadística y ciencia de datos aplicada.
          </p>
        </div>

        <div className="blog-preview__grid">
          {posts.map((post, i) => (
            <BlogCard key={post.slug} post={post} featured={i === 0} />
          ))}
        </div>

        <div className="section-more">
          <Link to="/blog" className="section-more__btn">
            Ver todos los posts →
          </Link>
        </div>

      </div>
    </section>
  )
}
