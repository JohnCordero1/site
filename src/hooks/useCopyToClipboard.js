import { useState } from 'react'

/**
 * Hook para copiar texto al portapapeles.
 *
 * Uso:
 *   const { copied, copy } = useCopyToClipboard()
 *   <button onClick={() => copy('texto@email.com')}>
 *     {copied ? '¡Copiado!' : 'Copiar'}
 *   </button>
 */
export function useCopyToClipboard(resetMs = 2000) {
  const [copied, setCopied] = useState(false)

  const copy = async (text) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), resetMs)
    } catch (err) {
      console.error('Error al copiar:', err)
    }
  }

  return { copied, copy }
}
