'use client'

import { useEffect, useRef, useState, type CSSProperties } from 'react'

interface Props {
  end: number
  prefix?: string
  suffix?: string
  duration?: number
  className?: string
  style?: CSSProperties
}

/**
 * Cuenta de 0 al valor final cuando entra en pantalla. Si el usuario prefiere
 * menos movimiento o no hay JS, muestra directamente el valor final.
 */
export default function CountUp({ end, prefix = '', suffix = '', duration = 1300, className = '', style }: Props) {
  const ref = useRef<HTMLSpanElement | null>(null)
  const started = useRef(false)
  const [val, setVal] = useState(end)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setVal(end)
      return
    }

    // Arranca desde 0 solo cuando hay animación disponible
    setVal(0)

    const io = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting && !started.current) {
            started.current = true
            const start = performance.now()
            const tick = (now: number) => {
              const p = Math.min(1, (now - start) / duration)
              const eased = 1 - Math.pow(1 - p, 3)
              setVal(Math.round(eased * end))
              if (p < 1) requestAnimationFrame(tick)
            }
            requestAnimationFrame(tick)
            io.disconnect()
          }
        })
      },
      { threshold: 0.4 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [end, duration])

  return (
    <span ref={ref} className={className} style={style}>
      {prefix}
      {val}
      {suffix}
    </span>
  )
}
