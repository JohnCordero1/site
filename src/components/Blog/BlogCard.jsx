import { Link } from 'react-router-dom'
import { formatDate } from '../../blog/posts'
import './BlogCard.css'

export default function BlogCard({ post, featured = false }) {
  const meta = post.kind === 'pdf'
    ? (post.readTime ? `PDF · ${post.readTime} min` : 'PDF')
    : (post.readTime ? `${post.readTime} min` : null)

  return (
    <article className={`blog-card ${featured ? 'blog-card--featured' : ''}`}>
      <Link to={`/blog/${post.slug}`} className="blog-card__link">

        {/* Header con tags y fecha */}
        <div className="blog-card__meta">
          <div className="blog-card__tags">
            {post.tags?.slice(0, 3).map(tag => (
              <span key={tag} className="blog-card__tag">{tag}</span>
            ))}
          </div>
          {meta && <span className="blog-card__read-time">{meta}</span>}
        </div>

        {/* Título */}
        <h3 className="blog-card__title">{post.title}</h3>

        {/* Descripción */}
        <p className="blog-card__desc">{post.description}</p>

        {/* Footer */}
        <div className="blog-card__footer">
          <span className="blog-card__date">{formatDate(post.date)}</span>
          <span className="blog-card__read-more">Leer más →</span>
        </div>

      </Link>
    </article>
  )
}
