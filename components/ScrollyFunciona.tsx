'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

interface Paso {
  num: string
  t: string
  d: string
  img: string
  alt: string
}

const pasos: Paso[] = [
  {
    num: '01',
    t: 'Valoración gratuita',
    d: 'Analizamos tu piso y te damos una renta estimada en 24 horas, sin compromiso.',
    img: '/hab-escritorio.jpg',
    alt: 'Escritorio de estudio en una habitación gestionada por Renttia',
  },
  {
    num: '02',
    t: 'Firmamos el contrato',
    d: 'El contrato es entre tú y Renttia. Sin inquilinos, sin intermediarios, sin avales.',
    img: '/hab-comun.jpg',
    alt: 'Zona común de un piso compartido gestionado por Renttia',
  },
  {
    num: '03',
    t: 'Lo ponemos a punto',
    d: 'Pintura, decoración, mobiliario y suministros a nuestro cargo. Listo para entrar.',
    img: '/hab-1.jpg',
    alt: 'Habitación con cama y escritorio puesta a punto por Renttia',
  },
  {
    num: '04',
    t: 'Cobras cada mes',
    d: 'Renta garantizada del 1 al 5. Sin llamadas, sin gestión, sin impagos.',
    img: '/hab-4.jpg',
    alt: 'Habitación amueblada y lista para alquilar por Renttia',
  },
]

export default function ScrollyFunciona() {
  const [active, setActive] = useState(0)
  const refs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const io = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.idx)
            setActive(idx)
          }
        })
      },
      // Activo cuando el bloque está en la franja central de la pantalla
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 },
    )
    refs.current.forEach(el => el && io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section id="como-funciona" className="bg-navy relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 lg:gap-16">
        {/* Columna visual fija (desktop) */}
        <div className="hidden lg:block">
          <div className="sticky top-0 h-screen flex items-center">
            <div className="relative w-full aspect-[4/5] max-h-[78vh] rounded-3xl overflow-hidden ring-1 ring-white/10">
              {pasos.map((p, i) => (
                <Image
                  key={p.img}
                  src={p.img}
                  alt={p.alt}
                  fill
                  sizes="45vw"
                  className="object-cover transition-all duration-700 ease-out"
                  style={{
                    opacity: i === active ? 1 : 0,
                    transform: i === active ? 'scale(1)' : 'scale(1.06)',
                  }}
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-navy/10" />
              {/* Número grande del paso activo */}
              <div className="absolute left-6 bottom-6">
                <span className="block font-serif text-7xl font-semibold leading-none" style={{ color: '#F5C842' }}>
                  {pasos[active].num}
                </span>
              </div>
              {/* Indicador de progreso */}
              <div className="absolute right-6 top-6 flex flex-col gap-2">
                {pasos.map((p, i) => (
                  <span
                    key={p.num}
                    className="h-6 w-1 rounded-full transition-colors duration-500"
                    style={{ backgroundColor: i === active ? '#F5C842' : 'rgba(255,255,255,0.25)' }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Columna de pasos */}
        <div className="lg:py-16">
          <div className="pt-20 lg:pt-28 pb-8 lg:pb-10">
            <span className="section-label" style={{ color: '#F5C842' }}>Cómo funciona</span>
            <h2 className="font-serif text-white text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.05] [text-wrap:balance] mt-1">
              Cómo funciona la gestión de tu alquiler con Renttia
            </h2>
          </div>
          {pasos.map((p, i) => (
            <div
              key={p.num}
              data-idx={i}
              ref={el => { refs.current[i] = el }}
              className="lg:min-h-[42vh] flex flex-col justify-center py-10 lg:py-6 border-t border-white/10 first:border-t-0 lg:border-0"
            >
              {/* Imagen en línea para móvil */}
              <div className="lg:hidden relative aspect-[4/3] rounded-2xl overflow-hidden mb-5 ring-1 ring-white/10">
                <Image src={p.img} alt={p.alt} fill sizes="100vw" className="object-cover" />
                <span className="absolute left-4 bottom-3 font-serif text-5xl font-semibold leading-none" style={{ color: '#F5C842' }}>{p.num}</span>
              </div>
              <div
                className="transition-all duration-500"
                style={{ opacity: active === i ? 1 : 0.55 }}
              >
                <span className="font-sans text-sm font-bold tracking-wide" style={{ color: '#F5C842' }}>Paso {p.num}</span>
                <h3 className="font-serif text-white text-2xl sm:text-3xl font-semibold leading-snug mt-2">{p.t}</h3>
                <p className="font-sans text-white/80 text-base sm:text-lg leading-relaxed mt-3 max-w-md">{p.d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
