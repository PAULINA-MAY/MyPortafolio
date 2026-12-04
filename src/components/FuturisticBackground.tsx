import { useEffect, useRef } from 'react'

/** accent-light (#F0C4D3) y accent-2-light (#F3CDB0) como "r, g, b" para los trazos del canvas. */
const COLORS = ['240, 196, 211', '243, 205, 176'] as const
const LINK_DISTANCE = 140
/** Radio (px) en que el puntero dispersa las partículas, intensidad del empuje y frenado posterior. */
const POINTER_RADIUS = 130
const POINTER_PUSH = 2
const PUSH_DAMPING = 0.93

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  /** velocidad extra causada por el puntero; decae sola */
  ex: number
  ey: number
  r: number
  color: (typeof COLORS)[number]
}

/**
 * Fondo futurista: orbes de luz, cuadrícula en movimiento, línea de escaneo y red de partículas.
 * `flip` refleja los orbes para alternar la composición entre secciones.
 */
export function FuturisticBackground({ flip = false }: { flip?: boolean }) {
  const rootRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const root = rootRef.current
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!root || !canvas || !ctx) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let width = 0
    let height = 0
    let particles: Particle[] = []
    let frame = 0
    let inView = true
    // El root tiene pointer-events-none, así que el puntero se sigue desde la ventana.
    const pointer = { x: 0, y: 0, active: false }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      width = rect.width
      height = rect.height
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const count = Math.min(70, Math.round((width * height) / 14000))
      particles = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        ex: 0,
        ey: 0,
        r: 1 + Math.random() * 1.5,
        color: COLORS[i % COLORS.length] ?? COLORS[0],
      }))
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)

      let px = 0
      let py = 0
      let hover = false
      if (pointer.active && !reduceMotion) {
        const rect = canvas.getBoundingClientRect()
        px = pointer.x - rect.left
        py = pointer.y - rect.top
        hover = px > -POINTER_RADIUS && px < width + POINTER_RADIUS && py > -POINTER_RADIUS && py < height + POINTER_RADIUS
      }

      for (const p of particles) {
        if (!reduceMotion) {
          if (hover) {
            const dx = p.x - px
            const dy = p.y - py
            const dist = Math.hypot(dx, dy)
            if (dist < POINTER_RADIUS && dist > 0.001) {
              const force = (1 - dist / POINTER_RADIUS) ** 2 * POINTER_PUSH
              p.ex += (dx / dist) * force
              p.ey += (dy / dist) * force
            }
          }
          p.x += p.vx + p.ex
          p.y += p.vy + p.ey
          p.ex *= PUSH_DAMPING
          p.ey *= PUSH_DAMPING
          if (p.x < 0 || p.x > width) {
            p.vx *= -1
            p.ex *= -1
            p.x = Math.min(Math.max(p.x, 0), width)
          }
          if (p.y < 0 || p.y > height) {
            p.vy *= -1
            p.ey *= -1
            p.y = Math.min(Math.max(p.y, 0), height)
          }
        }
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${p.color}, 0.85)`
        ctx.fill()
      }

      for (let i = 0; i < particles.length; i++) {
        const a = particles[i]
        if (!a) continue
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j]
          if (!b) continue
          const dist = Math.hypot(a.x - b.x, a.y - b.y)
          if (dist > LINK_DISTANCE) continue
          ctx.strokeStyle = `rgba(${a.color}, ${(1 - dist / LINK_DISTANCE) * 0.35})`
          ctx.lineWidth = 1
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
          ctx.stroke()
        }
      }
    }

    const loop = () => {
      draw()
      frame = requestAnimationFrame(loop)
    }
    const start = () => {
      if (!frame && !reduceMotion && inView && !document.hidden) frame = requestAnimationFrame(loop)
    }
    const stop = () => {
      if (frame) cancelAnimationFrame(frame)
      frame = 0
    }

    resize()
    draw()
    start()

    const resizeObserver = new ResizeObserver(() => {
      resize()
      draw()
    })
    resizeObserver.observe(canvas)

    // Fuera de pantalla se pausan tanto el canvas como las animaciones CSS.
    const viewObserver = new IntersectionObserver(([entry]) => {
      inView = entry?.isIntersecting ?? true
      root.dataset.paused = String(!inView)
      if (inView) start()
      else stop()
    })
    viewObserver.observe(root)

    const onVisibility = () => (document.hidden ? stop() : start())
    document.addEventListener('visibilitychange', onVisibility)

    const onPointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX
      pointer.y = e.clientY
      pointer.active = true
    }
    const onPointerEnd = (e: PointerEvent) => {
      if (e.type === 'pointerleave' || e.pointerType !== 'mouse') pointer.active = false
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerup', onPointerEnd, { passive: true })
    document.documentElement.addEventListener('pointerleave', onPointerEnd, { passive: true })

    return () => {
      stop()
      resizeObserver.disconnect()
      viewObserver.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerEnd)
      document.documentElement.removeEventListener('pointerleave', onPointerEnd)
    }
  }, [])

  return (
    <div ref={rootRef} aria-hidden="true" className="fx-root pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className={`fx-orb fx-orb-a absolute -top-24 h-96 w-96 rounded-full bg-accent-light/20 blur-3xl ${flip ? '-right-24' : '-left-24'}`}
      />
      <div
        className={`fx-orb fx-orb-b absolute -bottom-32 h-[28rem] w-[28rem] rounded-full bg-accent-2-light/15 blur-3xl ${flip ? 'left-0' : 'right-0'}`}
      />
      <div className="fx-grid absolute inset-0" />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <div className="fx-scan absolute inset-0" />
    </div>
  )
}
