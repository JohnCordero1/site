import { useState, useEffect } from 'react'

/**
 * Devuelve el id de la sección que está guiando la lectura.
 * Lo usa el Navbar para resaltar la sección visible de la portada.
 *
 * Se calcula por posición de scroll (no por intersección) para que
 * nunca queden dos secciones activas al mismo tiempo: se marca la
 * última sección cuyo inicio ya pasó el borde superior del contenido.
 *
 * @param {string[]} ids      Ids de las secciones a observar (/#id de la portada)
 * @param {string}   pathname Ruta actual (solo actúa en '/')
 */
export function useActiveSection(ids, pathname) {
  const [active, setActive] = useState(null)

  useEffect(() => {
    if (pathname !== '/') {
      setActive(null)
      return
    }

    const sections = ids
      .map(id => document.getElementById(id))
      .filter(Boolean)
    if (sections.length === 0) return

    let frame = null
    const offset = 100 // altura aproximada del navbar + un margen de lectura

    const update = () => {
      frame = null

      let current = sections[0].id
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= offset) current = section.id
        else break
      }

      setActive(current)
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
    // ids se reconstruye en cada render; basta con reaccionar a la ruta
  }, [pathname])

  return active
}
