import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { articulos } from '@/lib/blog-articulos'
import { SITE_URL } from '@/lib/site'
import BlogCTAPopup from '@/components/BlogCTAPopup'
import CTAButton from '@/components/CTAButton'
import Breadcrumbs from '@/components/Breadcrumbs'

interface Props { params: Promise<{ slug: string }> }

// Convierte la fecha en español del artículo (ej. "12 jul 2026") a ISO.
const MESES_POST: Record<string, number> = {
  ene: 0, feb: 1, mar: 2, abr: 3, may: 4, jun: 5,
  jul: 6, ago: 7, sep: 8, oct: 9, nov: 10, dic: 11,
}
function fechaAIso(fecha: string): string {
  const [d, m, y] = fecha.trim().split(/\s+/)
  const mes = MESES_POST[(m ?? '').toLowerCase().slice(0, 3)]
  const dd = parseInt(d, 10)
  const yy = parseInt(y, 10)
  if (Number.isNaN(dd) || mes === undefined || Number.isNaN(yy)) return new Date().toISOString()
  return new Date(Date.UTC(yy, mes, dd)).toISOString()
}

const CIUDADES_POST: [string, string][] = [
  ['Zaragoza', '/gestion-alquiler-zaragoza'],
  ['Huesca', '/gestion-alquiler-huesca'],
  ['Logroño', '/gestion-alquiler-logrono'],
]

export async function generateStaticParams() {
  return articulos.map(a => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const art = articulos.find(a => a.slug === slug)
  if (!art) return {}
  return {
    title: { absolute: art.tituloSEO ?? art.titulo },
    description: art.metaDescription,
    alternates: { canonical: `/blog/${art.slug}` },
    openGraph: {
      title: art.titulo,
      description: art.metaDescription,
      url: `/blog/${art.slug}`,
      images: [{ url: art.imagen }],
    },
  }
}

// Mismo chip para todas las categorías, con el dorado de la home.
const chipCategoria = 'bg-[#F5C842]/25 text-navy'

// Convierte los enlaces escritos como [texto](/ruta) en enlaces reales dentro del párrafo.
function conEnlaces(texto: string) {
  const partes = texto.split(/(\[[^\]]+\]\([^)]+\))/g)
  return partes.map((parte, i) => {
    const m = parte.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (!m) return parte
    return (
      <Link key={i} href={m[2]} className="text-navy font-medium underline underline-offset-4 decoration-[#F5C842] decoration-2 hover:decoration-navy transition-colors">
        {m[1]}
      </Link>
    )
  })
}

function slugifyH2(texto: string) {
  return texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

export default async function ArticuloPage({ params }: Props) {
  const { slug } = await params
  const art = articulos.find(a => a.slug === slug)
  if (!art) notFound()

  const h2s = art.contenido.filter(b => b.tipo === 'h2' && b.texto)

  const fechaIso = fechaAIso(art.fecha)
  const actualizadoIso = fechaAIso(art.actualizado ?? art.fecha)
  const blogPostingSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: art.titulo,
    description: art.metaDescription,
    datePublished: fechaIso,
    dateModified: actualizadoIso,
    author: { '@type': 'Organization', name: art.autor, url: SITE_URL },
    publisher: {
      '@type': 'Organization',
      name: 'Renttia',
      url: SITE_URL,
      logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo.png` },
    },
    image: art.imagen,
    mainEntityOfPage: `${SITE_URL}/blog/${art.slug}`,
    url: `${SITE_URL}/blog/${art.slug}`,
  }

  const relacionados = articulos.filter(a => a.slug !== art.slug).slice(0, 3)

  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <section className="bg-navy relative overflow-hidden -mt-16 z-[1]">
        <div className="absolute inset-0">
          <Image src={art.imagen} alt="" fill sizes="100vw" className="object-cover opacity-40 parallax-img" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-navy/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/30 to-navy/60" />
        </div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative pt-28 pb-14 lg:pt-32 lg:pb-20">
          {/* Migas de pan */}
          <div className="mb-5">
            <Breadcrumbs items={[{ name: 'Inicio', href: '/' }, { name: 'Blog', href: '/blog' }, { name: art.titulo, href: `/blog/${art.slug}` }]} />
          </div>
          {/* Volver — bloque propio */}
          <div className="mb-5">
            <Link href="/blog" className="inline-flex items-center gap-2 text-white/80 hover:text-white text-sm font-sans font-semibold transition-colors">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
              Volver al blog
            </Link>
          </div>
          {/* Categoría */}
          <div className="mb-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 font-sans text-xs font-medium text-white/90 backdrop-blur-sm">
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#F5C842' }} />
              {art.categoria}
            </span>
          </div>
          {/* H1 — keyword principal */}
          <h1 className="font-serif text-white text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.08] mb-5 max-w-4xl [text-wrap:balance]">
            {art.titulo}
          </h1>
          <div className="flex flex-wrap items-center gap-2 text-xs font-sans text-white/70">
            <span>Por <span className="text-white font-medium">{art.autor}</span></span>
            <span>·</span>
            <time dateTime={fechaIso.slice(0, 10)}>Publicado: {art.fecha}</time>
            {art.actualizado && art.actualizado !== art.fecha && (
              <>
                <span>·</span>
                <time dateTime={actualizadoIso.slice(0, 10)}>Actualizado: {art.actualizado}</time>
              </>
            )}
            <span>·</span>
            <span>{art.lectura} de lectura</span>
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingSchema) }} />

      {/* ── IMAGEN DESTACADA ─────────────────────────────────────────── */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-2">
        <div className="relative rounded-3xl overflow-hidden h-52 sm:h-72 lg:h-[420px] shadow-[0_24px_60px_rgba(18,52,98,0.18)] ring-1 ring-navy/10">
          <Image
            src={art.imagen}
            alt={art.titulo}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-cover"
          />
        </div>
      </div>

      {/* ── LAYOUT: sidebar + contenido ──────────────────────────────── */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="lg:grid lg:grid-cols-[1fr_260px] lg:gap-12">

          {/* ── CONTENIDO PRINCIPAL ───────────────────────────── */}
          <article>
            {/* Extracto */}
            <p className="font-serif text-navy/80 text-xl sm:text-2xl font-medium leading-relaxed italic mb-10 pb-10 border-b border-navy/10">
              {art.extracto}
            </p>

            {/* Cuerpo dinámico */}
            <div>
              {art.contenido.map((bloque, i) => {
                if (bloque.tipo === 'toc') return (
                  <nav key={i} className="my-8 bg-cream border border-navy/10 rounded-3xl px-6 py-5">
                    <p className="font-sans text-navy font-semibold text-sm uppercase tracking-widest mb-3">En este artículo</p>
                    <ol className="space-y-1.5">
                      {h2s.map((h, j) => (
                        <li key={j} className="flex items-start gap-2">
                          <span className="font-sans text-sm font-semibold shrink-0" style={{ color: '#B8860B' }}>{j + 1}.</span>
                          <a href={`#${slugifyH2(h.texto!)}`} className="font-sans text-navy/70 hover:text-cta text-sm leading-snug transition-colors">
                            {h.texto}
                          </a>
                        </li>
                      ))}
                    </ol>
                  </nav>
                )
                if (bloque.tipo === 'h2') return (
                  <h2 key={i} id={slugifyH2(bloque.texto!)} className="font-serif text-navy text-2xl sm:text-3xl font-semibold tracking-tight mt-12 mb-4 leading-tight scroll-mt-24 [text-wrap:balance]">
                    {bloque.texto}
                  </h2>
                )
                if (bloque.tipo === 'h3') return (
                  <h3 key={i} className="font-serif text-navy text-xl font-semibold mt-8 mb-3 leading-snug">
                    {bloque.texto}
                  </h3>
                )
                if (bloque.tipo === 'p') return (
                  <p key={i} className="font-sans font-normal text-slate-700 text-[1.05rem] leading-relaxed mb-5">
                    {conEnlaces(bloque.texto!)}
                  </p>
                )
                if (bloque.tipo === 'ul') return (
                  <ul key={i} className="mb-6 space-y-2 pl-1">
                    {bloque.items?.map((item, j) => (
                      <li key={j} className="flex items-start gap-3 font-sans font-normal text-slate-700 text-[1.05rem]">
                        <span className="mt-1 w-5 h-5 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: 'rgba(245,200,66,0.22)' }}>
                          <svg className="w-3 h-3" style={{ color: '#B8860B' }} fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </span>
                        {conEnlaces(item)}
                      </li>
                    ))}
                  </ul>
                )
                if (bloque.tipo === 'ol') return (
                  <ol key={i} className="mb-6 space-y-2 pl-1">
                    {bloque.items?.map((item, j) => (
                      <li key={j} className="flex items-start gap-3 font-sans font-normal text-slate-700 text-[1.05rem]">
                        <span className="mt-0.5 w-6 h-6 rounded-full bg-navy flex items-center justify-center shrink-0 text-white text-xs font-sans font-medium">
                          {j + 1}
                        </span>
                        {conEnlaces(item)}
                      </li>
                    ))}
                  </ol>
                )
                if (bloque.tipo === 'destacado') return (
                  <blockquote key={i} className="my-8 border-l-4 border-[#F5C842] bg-[#F5C842]/10 rounded-r-3xl px-6 py-5">
                    <p className="font-serif text-navy text-lg sm:text-xl font-medium leading-relaxed italic">
                      {conEnlaces(bloque.texto!)}
                    </p>
                  </blockquote>
                )
                return null
              })}
            </div>

            {/* FAQs — si el artículo las tiene */}
            {art.faqs && art.faqs.length > 0 && (
              <div className="mt-12 pt-10 border-t border-navy/10">
                <h2 className="font-serif text-navy text-2xl sm:text-3xl font-semibold tracking-tight mb-6">Preguntas frecuentes</h2>
                <div className="space-y-5">
                  {art.faqs.map((faq, i) => (
                    <div key={i} className="border border-navy/10 bg-cream rounded-3xl p-5 sm:p-6">
                      <h3 className="font-serif font-semibold text-navy text-lg mb-2">{faq.pregunta}</h3>
                      <p className="font-sans text-slate-700 text-sm sm:text-base leading-relaxed">{conEnlaces(faq.respuesta)}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Interlinking — si el artículo tiene enlaces sugeridos */}
            {art.enlaces && art.enlaces.length > 0 && (
              <div className="mt-10 pt-8 border-t border-navy/10">
                <p className="font-sans text-navy/40 text-[0.65rem] uppercase tracking-widest font-semibold mb-4">Artículos relacionados que te pueden interesar</p>
                <ul className="space-y-2">
                  {art.enlaces.map((enlace, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <svg className="w-3.5 h-3.5 text-cta shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                      <Link href={enlace.href} className="font-sans text-navy/70 hover:text-cta text-sm transition-colors underline underline-offset-2">
                        {enlace.texto}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Cierre — enlaces a las ciudades */}
            <div className="mt-12 pt-10 border-t border-navy/10">
              <h2 className="font-serif text-navy text-2xl sm:text-3xl font-semibold tracking-tight mb-6 [text-wrap:balance]">
                ¿Tienes un piso en Zaragoza, Huesca o Logroño?
              </h2>
              <div className="flex flex-wrap gap-3 mb-6">
                {CIUDADES_POST.map(([nombre, href]) => (
                  <Link key={href} href={href}
                    className="font-sans text-sm font-semibold text-navy border border-navy/15 rounded-full px-4 py-2 hover:border-[#F5C842] hover:bg-[#F5C842]/15 transition-colors">
                    {nombre}
                  </Link>
                ))}
              </div>
              <CTAButton texto="Solicitar valoración →" className="btn-cta-gold text-sm py-3 px-6" />
            </div>

            {/* CTA con popup */}
            <BlogCTAPopup />
          </article>

          {/* ── SIDEBAR — sticky desktop ───────────────────────── */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 space-y-6">
              {/* Mini CTA */}
              <div className="rounded-3xl bg-navy p-6 text-center" style={{ backgroundImage: 'radial-gradient(ellipse at 100% 0%, rgba(245,200,66,0.18), transparent 60%)' }}>
                <p className="font-serif text-white text-xl font-semibold leading-snug mb-3">
                  ¿Quieres cobrar cada mes sin gestionar nada?
                </p>
                <p className="font-sans text-white/75 text-xs mb-5">Valoración gratuita en menos de 24 h.</p>
                <CTAButton texto="Solicitar valoración →" className="btn-cta-gold text-sm py-3 px-5 w-full" />
              </div>
              {/* Artículos relacionados */}
              {relacionados.length > 0 && (
                <div>
                  <p className="font-sans text-navy/40 text-[0.65rem] uppercase tracking-widest font-semibold mb-3">Más artículos</p>
                  <div className="space-y-3">
                    {relacionados.map(rel => (
                      <Link key={rel.slug} href={`/blog/${rel.slug}`}
                        className="group flex gap-3 items-start p-3 rounded-xl hover:bg-navy/4 transition-colors border border-transparent hover:border-navy/8">
                        <div className="relative w-14 h-14 rounded-lg overflow-hidden shrink-0 bg-navy-50">
                          <Image src={rel.imagen} alt={rel.titulo} fill sizes="56px" className="object-cover group-hover:scale-105 transition-transform duration-300" />
                        </div>
                        <p className="font-serif text-navy text-base font-semibold leading-snug">
                          {rel.titulo}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </aside>

        </div>

        {/* Artículos relacionados — solo móvil/tablet */}
        {relacionados.length > 0 && (
          <div className="mt-14 pt-10 border-t border-navy/10 lg:hidden">
            <span className="section-label">Artículos relacionados</span>
            <div className="grid sm:grid-cols-3 gap-4 mt-5">
              {relacionados.map(rel => (
                <Link key={rel.slug} href={`/blog/${rel.slug}`}
                  className="group flex flex-col bg-white rounded-3xl border border-navy/10 overflow-hidden shadow-[0_8px_32px_rgba(18,52,98,0.06)] hover:shadow-[0_16px_48px_rgba(18,52,98,0.12)] transition-all duration-300">
                  <div className="relative h-32 overflow-hidden bg-navy-50 shrink-0">
                    <Image src={rel.imagen} alt={rel.titulo} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-4">
                    <span className={`inline-block text-[0.6rem] font-sans font-semibold uppercase tracking-widest px-2 py-0.5 rounded-full mb-2 ${chipCategoria}`}>
                      {rel.categoria}
                    </span>
                    <h3 className="font-serif text-navy text-base font-semibold leading-snug">
                      {rel.titulo}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  )
}
