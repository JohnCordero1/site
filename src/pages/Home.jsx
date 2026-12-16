import { useEffect } from 'react'
import Perfil          from '../components/Perfil'
import ProjectsSection from '../components/Projects/ProjectsSection'
import Research        from '../components/Research'
import Resources       from '../components/Resources'
import BlogPreview     from '../components/Blog/BlogPreview'

export default function Home() {
  // Aparición suave de cada sección al entrar en pantalla (se omite
  // si el usuario prefiere menos movimiento)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const sections = document.querySelectorAll('.section')
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.06 }
    )
    sections.forEach(s => {
      s.classList.add('reveal')
      observer.observe(s)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Perfil />
      <ProjectsSection />
      <Research />
      <Resources />
      <BlogPreview />
    </>
  )
}
