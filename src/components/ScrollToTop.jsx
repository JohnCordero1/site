import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Vuelve al inicio de la página cada vez que cambia la ruta.
 * Evita que al entrar a /projects, /resources o /blog se conserve
 * el scroll de la Home.
 */
export default function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}
