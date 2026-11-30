import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import CTAButton from '@/components/CTAButton'
import { articulos, type Articulo } from '@/lib/blog-articulos'

export const metadata: Metadata = {
  title: { absolute: 'Blog para propietarios: alquilar sin riesgos | Renttia' },
  description:
    'Guías claras para propietarios: impagos, inquiokupación, Ley de Vivienda, contratos y rent to rent. Lo que necesitas saber antes de alquilar tu piso.',
  alternates: { canonical: '/blog' },
  openGraph: {
    title: 'Blog para propietarios: alquilar sin riesgos | Renttia',
    url: '/blog',
  },
}

// Secciones del índice según el plan SEO (H2 de /blog).
const SECCIONES: { id: string; titulo: string; slugs: string[] }[] = [
  {
    id: 'impagos',
    titulo: 'Impagos e inquiokupación',
    slugs: [
      'inquiocupacion-como-evitarla-propietario',
      'como-echar-a-un-inquiokupa',
      'impagos-alquiler-coste-real-propietario',
      'trucos-para-echar-a-un-inquilino-que-no-paga',
    ],
  },
  {
    id: 'leyes',
    titulo: 'Leyes y contratos',
    slugs: [
      'prorroga-contrato-alquiler',
      'se-puede-echar-a-un-inquilino-por-necesitar-el-piso',
      'nueva-ley-para-echar-inquilinos',
      'ley-de-vivienda-alquiler',
      'contrato-arrendamiento-uso-distinto-vivienda-propietarios',
    ],
  },
  {
    id: 'alternativas',
    titulo: 'Rent to rent y alternativas',
    slugs: [
      'rent-to-rent-que-es-beneficios-propietario',
      'como-alquilar-piso-sin-preocupaciones-2026',
      'piso-en-herencia-que-hacer',
    ],
  },
]

// Mismo chip para todas las categorías, con el dorado de la home.
const chipCategoria = 'bg-[#F5C842]/25 text-navy'

function Tarjeta({ art }: { art: Articulo }) {
  return (
    <Link href={`/blog/${art.slug}`}
      className="group flex flex-col bg-white rounded-3xl border border-navy/10 overflow-hidden shadow-[0_8px_32px_rgba(18,52,98,0.06)] hover:shadow-[0_16px_48px_rgba(18,52,98,0.12)] hover:-translate-y-0.5 transition-all duration-300">
      <div className="relative h-48 overflow-hidden bg-navy-50 shrink-0">
        <Image
          src={art.imagen}
          alt={art.titulo}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-6 flex flex-col flex-1">
        <span className={`inline-block text-[0.65rem] font-sans font-semibold uppercase tracking-widest px-2.5 py-1 rounded-full mb-4 self-start ${chipCategoria}`}>
          {art.categoria}
        </span>
        <h3 className="font-serif text-navy text-xl font-semibold leading-snug mb-3 flex-1 [text-wrap:balance]">
          {art.titulo}
        </h3>
        <p className="font-sans text-slate-600 text-sm leading-relaxed mb-5 line-clamp-3">
          {art.extracto}
        </p>
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-navy/5">
          <div className="flex items-center gap-2 text-xs font-sans text-slate-500">
            <span>{art.fecha}</span>
            <span>·</span>
            <span>{art.lectura}</span>
          </div>
          <svg className="w-4 h-4 text-navy/30 group-hover:text-navy group-hover:translate-x-1 transition-all duration-200"
            fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </div>
      </div>
    </Link>
  )
}

// Fecha "12 jul 2026" → número ordenable, para mostrar primero lo más reciente.
const MESES: Record<string, number> = { ene: 0, feb: 1, mar: 2, abr: 3, may: 4, jun: 5, jul: 6, ago: 7, sep: 8, oct: 9, nov: 10, dic: 11 }
function orden(fecha: string) {
  const [d, m, y] = fecha.split(' ')
  return Number(y) * 10000 + (MESES[m] ?? 0) * 100 + Number(d)
}

export default function BlogPage() {
  const porFecha = [...articulos].sort((a, b) => orden(b.fecha) - orden(a.fecha))
  const [destacado, ...resto] = porFecha
  const recientes = resto.slice(0, 2)

  return (
    <>
      {/* ── HERO — mismo lenguaje que la home ───────────────────────── */}
      <section className="bg-navy relative overflow-hidden -mt-16 z-[1]">
        <Image src="/hab-escritorio.jpg" alt="" fill priority sizes="100vw" className="object-cover opacity-25 parallax-img" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-navy/50" />
        <div className="pointer-events-none absolute top-0 right-0 w-[40rem] h-[40rem] rounded-full" style={{ background: 'radial-gradient(circle, rgba(245,200,66,0.12), transparent 60%)' }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative pt-32 pb-16 lg:pt-36 lg:pb-24">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 font-sans text-xs sm:text-sm font-medium text-white/90 fade-in backdrop-blur-sm">
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#F5C842' }} />
              Recursos y consejos
            </p>
            <h1 className="h1-hero text-white mt-6 [text-wrap:balance] fade-up">
              Blog para propietarios: <span className="serif-italic" style={{ color: '#F5C842' }}>alquilar sin riesgos</span>
            </h1>
            <p className="font-sans text-white/90 text-lg sm:text-xl leading-relaxed mt-6 max-w-2xl fade-up fade-up-delay-1">
              Guías claras sobre impagos, inquiokupación, Ley de Vivienda, contratos y rent to rent:
              lo que necesitas saber antes de alquilar tu piso.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECCIONES — accesos rápidos bajo la navbar ───────────────── */}
      <nav aria-label="Secciones del blog" className="bg-cream/95 backdrop-blur border-b border-navy/10 py-4 sticky top-[72px] z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 overflow-x-auto">
            {[{ id: 'ultimas', titulo: 'Últimas guías' }, ...SECCIONES].map((sec, i) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className={`shrink-0 text-xs font-sans font-medium px-4 py-2 rounded-full transition-colors ${
                  i === 0
                    ? 'bg-navy text-white'
                    : 'bg-white border border-navy/10 text-navy hover:border-[#F5C842] hover:bg-[#F5C842]/15'
                }`}
              >
                {sec.titulo}
              </a>
            ))}
          </div>
        </div>
      </nav>

      <div className="fade-bottom-navy">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20">

        {/* ── ÚLTIMAS GUÍAS ─────────────────────────────────────────── */}
        <section id="ultimas" className="scroll-mt-40">
          <span className="section-label">Recién publicadas</span>
          <h2 className="font-serif text-navy text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.05] mb-8">Últimas guías</h2>
          <Link href={`/blog/${destacado.slug}`}
            className="group grid lg:grid-cols-2 gap-8 bg-white rounded-3xl border border-navy/10 overflow-hidden shadow-[0_8px_32px_rgba(18,52,98,0.06)] hover:shadow-[0_16px_48px_rgba(18,52,98,0.12)] transition-all duration-300">
            <div className="relative h-64 lg:h-auto overflow-hidden bg-navy-50">
              <Image
                src={destacado.imagen}
                alt={destacado.titulo}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-8 flex flex-col justify-center">
              <span className={`inline-block text-[0.65rem] font-sans font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4 self-start ${chipCategoria}`}>
                {destacado.categoria}
              </span>
              <h3 className="font-serif text-navy text-2xl sm:text-4xl font-semibold tracking-tight leading-[1.1] mb-4 [text-wrap:balance]">
                {destacado.titulo}
              </h3>
              <p className="font-sans text-slate-600 text-base leading-relaxed mb-6">
                {destacado.extracto}
              </p>
              <div className="flex items-center gap-4 text-xs font-sans text-slate-500">
                <span>{destacado.fecha}</span>
                <span>·</span>
                <span>{destacado.lectura} lectura</span>
              </div>
            </div>
          </Link>
          <div className="grid sm:grid-cols-2 gap-6 mt-6">
            {recientes.map(art => <Tarjeta key={art.slug} art={art} />)}
          </div>
        </section>

        {/* ── SECCIONES POR TEMA ────────────────────────────────────── */}
        {SECCIONES.map(sec => {
          const lista = sec.slugs.map(sl => articulos.find(a => a.slug === sl)).filter((a): a is Articulo => !!a)
          return (
            <section key={sec.id} id={sec.id} className="mt-16 sm:mt-20 scroll-mt-40">
              <h2 className="font-serif text-navy text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.05] mb-8">{sec.titulo}</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {lista.map(art => <Tarjeta key={art.slug} art={art} />)}
              </div>
            </section>
          )
        })}

      </div>
      </div>

      {/* ── CIERRE — como la home ─────────────────────────────────────── */}
      <section className="bg-navy py-20 sm:py-28 relative overflow-hidden">
        <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[50rem] h-[50rem] rounded-full" style={{ background: 'radial-gradient(circle, rgba(245,200,66,0.12), transparent 60%)' }} />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="font-serif text-white text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.05] [text-wrap:balance]">
            ¿Tienes un piso en Zaragoza, Huesca o Logroño?
          </p>
          <p className="font-sans text-white/85 text-lg mt-6 max-w-2xl mx-auto">
            Pide una valoración gratuita y te decimos en 24 horas qué renta te podemos pagar
            cada mes. Sin compromiso.
          </p>
          <div className="mt-8 flex justify-center">
            <CTAButton texto="Solicitar valoración gratuita" className="btn-cta-gold" />
          </div>
        </div>
      </section>
    </>
  )
}
