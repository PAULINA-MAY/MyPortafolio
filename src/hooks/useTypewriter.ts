import { useEffect, useState } from 'react'

/** Escribe `text` letra por letra; con movimiento reducido lo muestra completo. */
export function useTypewriter(text: string, speed = 90, startDelay = 400) {
  const reduceMotion =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (reduceMotion) return
    setCount(0)
    let interval = 0
    const timeout = window.setTimeout(() => {
      interval = window.setInterval(() => {
        setCount((c) => {
          if (c + 1 >= text.length) window.clearInterval(interval)
          return Math.min(c + 1, text.length)
        })
      }, speed)
    }, startDelay)
    return () => {
      window.clearTimeout(timeout)
      window.clearInterval(interval)
    }
  }, [text, speed, startDelay, reduceMotion])

  return {
    typed: reduceMotion ? text : text.slice(0, count),
    done: reduceMotion || count >= text.length,
  }
}
