import { useParams, Link, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import remarkMath from 'remark-math'
import rehypeKatex from 'rehype-katex'
import 'katex/dist/katex.min.css'
import { getPostBySlug, getAllPosts, formatDate } from '../blog/posts'
import { asset } from '../utils/asset'
import './BlogPost.css'

export default function BlogPost() {
  const { slug }   = useParams()
  const navigate   = useNavigate()
  const post       = getPostBySlug(slug)
  const allPosts   = getAllPosts()
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!post) navigate('/blog', { replace: true })
    window.scrollTo(0, 0)
  }, [slug])

  if (!post) return null

  // Posts anterior y siguiente
  const idx  = allPosts.findIndex(p => p.slug === slug)
  const prev = allPosts[idx + 1] || null
  const next = allPosts[idx - 1] || null

  const hasContent = Boolean(post.content && post.content.trim())
  const pdfUrl     = post.pdf ? asset(post.pdf) : null
  const pdfName    = post.pdf ? post.pdf.split('/').pop() : ''

  const handleCopy = async () => {
    await navigator.clipboard.writeText(window.location.href)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="post-page">
      <div className="container post-page__inner">

        {/* ── Columna principal ── */}
        <article className="post-article">

          {/* Breadcrumb */}
          <div className="post-article__breadcrumb">
            <Link to="/">Inicio</Link>
            <span>›</span>
            <Link to="/blog">Blog</Link>
            <span>›</span>
            <span>{post.title}</span>
          </div>

          {/* Header del post */}
          <header className="post-article__header">
            <div className="post-article__tags">
              {post.tags?.map(tag => (
                <span key={tag} className="post-article__tag">{tag}</span>
              ))}
            </div>
            <h1 className="post-article__title">{post.title}</h1>
            <p className="post-article__desc">{post.description}</p>
            <div className="post-article__meta">
              <span className="post-article__date">{formatDate(post.date)}</span>
              {post.kind === 'pdf' ? (
                <span className="post-article__read">
                  Documento PDF{post.readTime ? ` · ${post.readTime} min` : ''}
                </span>
              ) : post.readTime ? (
                <span className="post-article__read">{post.readTime} min de lectura</span>
              ) : null}
              <button className="post-article__share" onClick={handleCopy}>
                {copied ? 'Enlace copiado' : 'Compartir'}
              </button>
            </div>
          </header>

          {/* Contenido Markdown: el post completo, o la introducción si además lleva PDF */}
          {hasContent && (
            <div className="post-article__content">
              <ReactMarkdown
                remarkPlugins={[remarkGfm, remarkMath]}
                rehypePlugins={[rehypeKatex]}
                components={{
                  // Bloques de código con estilo (el código en línea se estiliza por CSS)
                  pre({ children }) {
                    const child = Array.isArray(children) ? children[0] : children
                    const className = child?.props?.className || ''
                    const lang = className.replace('language-', '')
                    return (
                      <div className="post-code-block">
                        {lang && <span className="post-code-block__lang">{lang}</span>}
                        <pre>{children}</pre>
                      </div>
                    )
                  },
                  // Tablas responsivas
                  table({ children }) {
                    return (
                      <div className="post-table-wrapper">
                        <table>{children}</table>
                      </div>
                    )
                  },
                  // Links externos abren en nueva pestaña
                  a({ href, children }) {
                    const isExternal = href?.startsWith('http')
                    return (
                      <a
                        href={href}
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noopener noreferrer' : undefined}
                      >
                        {children}
                      </a>
                    )
                  },
                }}
              >
                {post.content}
              </ReactMarkdown>
            </div>
          )}

          {/* Visor de PDF incrustado (frontmatter con `pdf: '/docs/archivo.pdf'`) */}
          {post.kind === 'pdf' && (
            <div className="post-article__pdf">
              <div className="post-article__pdf-bar">
                <span className="post-article__pdf-name">{pdfName}</span>
                <a
                  href={pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="post-article__pdf-open"
                >
                  Abrir en nueva pestaña ↗
                </a>
                <a href={pdfUrl} download className="post-article__pdf-download">
                  Descargar
                </a>
              </div>
              <iframe
                src={pdfUrl}
                title={post.title}
                className="post-article__pdf-frame"
              />
            </div>
          )}

          {/* Navegación anterior / siguiente */}
          <nav className="post-nav">
            {prev ? (
              <Link to={`/blog/${prev.slug}`} className="post-nav__link post-nav__link--prev">
                <span className="post-nav__arrow">←</span>
                <div>
                  <span className="post-nav__label">Post anterior</span>
                  <span className="post-nav__title">{prev.title}</span>
                </div>
              </Link>
            ) : <div />}

            {next && (
              <Link to={`/blog/${next.slug}`} className="post-nav__link post-nav__link--next">
                <div>
                  <span className="post-nav__label">Post siguiente</span>
                  <span className="post-nav__title">{next.title}</span>
                </div>
                <span className="post-nav__arrow">→</span>
              </Link>
            )}
          </nav>
        </article>

        {/* ── Sidebar ── */}
        <aside className="post-sidebar">
          <div className="post-sidebar__card">
            <h3 className="post-sidebar__title">Otros posts</h3>
            <ul className="post-sidebar__list">
              {allPosts
                .filter(p => p.slug !== slug)
                .slice(0, 5)
                .map(p => (
                  <li key={p.slug}>
                    <Link to={`/blog/${p.slug}`} className="post-sidebar__link">
                      <span className="post-sidebar__link-title">{p.title}</span>
                      <span className="post-sidebar__link-date">{formatDate(p.date)}</span>
                    </Link>
                  </li>
                ))}
            </ul>
            <Link to="/blog" className="post-sidebar__all">Ver todos →</Link>
          </div>
        </aside>

      </div>
    </div>
  )
}
