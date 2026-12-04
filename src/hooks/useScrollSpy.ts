import { useEffect, useRef, useState } from 'react'

/**
 * Detecta la sección activa (la última cuyo borde superior ya pasó el 35 % del viewport),
 * si la página ya se desplazó, y escribe el progreso total (0→1) en la variable CSS `--page`
 * del elemento devuelto en `ref`. El progreso va directo al DOM para no re-renderizar por frame.
 */
export function useScrollSpy<T extends HTMLElement>(ids: readonly string[]) {
  const ref = useRef<T>(null)
  const [active, setActive] = useState(ids[0] ?? '')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    let frame = 0
    const update = () => {
      frame = 0
      const vh = window.innerHeight
      const max = document.documentElement.scrollHeight - vh

      let current = ids[0] ?? ''
      for (const id of ids) {
        const section = document.getElementById(id)
        if (section && section.getBoundingClientRect().top <= vh * 0.35) current = id
      }
      if (max > 0 && window.scrollY >= max - 2) current = ids[ids.length - 1] ?? current

      const page = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0
      el.style.setProperty('--page', page.toFixed(4))
      setActive(current)
      setScrolled(window.scrollY > 10)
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
  }, [ids])

  return { ref, active, scrolled }
}
