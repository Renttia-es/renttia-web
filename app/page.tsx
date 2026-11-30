import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import CTAButton from '@/components/CTAButton'
import Reveal from '@/components/Reveal'
import ScrollyFunciona from '@/components/ScrollyFunciona'
import { SITE_URL } from '@/lib/site'

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Renttia',
  url: SITE_URL,
}

export const metadata: Metadata = {
  title: { absolute: 'Gestión de alquileres con renta garantizada | Renttia' },
  description:
    'Gestión de alquileres en Zaragoza, Huesca y Logroño: firmamos contigo, cobras cada mes y nos ocupamos de todo. Pide tu valoración gratuita.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Gestión de alquileres con renta garantizada | Renttia',
    url: '/',
  },
}

const ciudadesPropietarios = [
  {
    ciudad: 'Zaragoza', slug: 'gestion-alquiler-zaragoza',
    descripcion: 'Gestión de pisos compartidos premium en el corazón de Zaragoza. Renta garantizada y cero preocupaciones.',
    imagen: '/hab-comun.jpg',
    titulo: 'Gestión y supervisión de viviendas en Zaragoza',
  },
  {
    ciudad: 'Huesca', slug: 'gestion-alquiler-huesca',
    descripcion: 'Pioneros en gestión de pisos compartidos en Huesca. Mercado con alta demanda y poca oferta.',
    imagen: '/hab-4.jpg',
    titulo: 'Cobertura y protección para propietarios en Huesca',
  },
  {
    ciudad: 'Logroño', slug: 'gestion-alquiler-logrono',
    descripcion: 'Nueva ciudad en expansión. Alta demanda de alquiler compartido y poca oferta de calidad gestionada.',
    imagen: '/hab-escritorio.jpg',
    titulo: 'Nueva ciudad: gestión de pisos compartidos en Logroño',
  },
]

const razones = [
  {
    t: 'Cobras del 1 al 5 de cada mes',
    d: 'Desde el primer mes de contrato, aunque una habitación esté vacía o un inquilino se retrase.',
  },
  {
    t: 'Sin llamadas de inquilinos',
    d: 'Renttia es tu único interlocutor. Averías, incidencias y cambios de inquilino los llevamos nosotros.',
  },
  {
    t: 'Piso devuelto en perfecto estado',
    d: 'Lo ponemos a punto antes de empezar, sin coste para ti, y lo mantenemos durante el contrato. Te lo devolvemos igual o mejor, con el desgaste normal del uso.',
  },
]

const fotos = [
  { src: '/hab-1.jpg', alt: 'Habitación con cama y escritorio para estudiante', label: 'Cama y escritorio', clase: 'lg:col-span-2 lg:row-span-2 min-h-[280px] lg:min-h-[560px]' },
  { src: '/hab-escritorio.jpg', alt: 'Escritorio de estudio en habitación', label: 'Zona de trabajo', clase: 'min-h-[200px]' },
  { src: '/hab-armario.jpg', alt: 'Armario y almacenaje en habitación', label: 'Armario', clase: 'min-h-[200px]' },
  { src: '/hab-comun.jpg', alt: 'Zona común del piso compartido', label: 'Zonas comunes', clase: 'lg:col-span-2 min-h-[220px]' },
]

// Comparativa del plan SEO: tres formas de alquilar tu piso.
const comparativa = {
  columnas: ['Alquilas tú a un particular', 'Seguro de impago', 'Renttia'],
  filas: [
    { criterio: 'Quién firma contigo', tradicional: 'Un inquilino particular', seguro: 'Un inquilino particular', renttia: 'Renttia, una empresa' },
    { criterio: 'Si no paga', tradicional: 'Reclamas tú y vas a juicio', seguro: 'Cobras tras la franquicia y hasta el límite de la póliza', renttia: 'Renttia te paga igual, del día 1 al 5' },
    { criterio: 'Si el piso queda vacío', tradicional: 'No cobras', seguro: 'No cobras', renttia: 'Cobras igual' },
    { criterio: 'Llamadas y averías', tradicional: 'Las atiendes tú', seguro: 'Las atiendes tú', renttia: 'Las atiende Renttia' },
    { criterio: 'Requisitos', tradicional: 'Los que pidas', seguro: 'El inquilino debe pasar el estudio de la aseguradora', renttia: 'Sin estudio de solvencia ni avales' },
    { criterio: 'Coste para ti', tradicional: 'Tu tiempo', seguro: 'La prima del seguro', renttia: 'Sin coste' },
  ],
}

// Preguntas frecuentes del plan SEO (visibles, sin código FAQPage).
const faqsHome = [
  { pregunta: '¿Qué es exactamente lo que hace Renttia?', respuesta: 'Firmamos un contrato de alquiler contigo, te pagamos la renta pactada cada mes y nos encargamos del resto: preparar el piso, buscar inquilinos, cobrarles, atender averías y gestionar el papeleo.' },
  { pregunta: '¿Cuándo cobro?', respuesta: 'Entre el día 1 y el 5 de cada mes, desde el primer mes de contrato. Cobras aunque una habitación esté vacía o un inquilino se retrase.' },
  { pregunta: '¿Quién vive en mi piso?', respuesta: 'Inquilinos que elige y gestiona Renttia, sobre todo estudiantes y profesionales en habitaciones individuales o de pareja. Tú tienes un único interlocutor: Renttia.' },
  { pregunta: '¿Qué pasa si un inquilino deja de pagar o no se va?', respuesta: 'Tu renta no cambia: tu contrato es con Renttia y somos nosotros quienes reclamamos al inquilino. Al terminar, si así lo acordamos, te devolvemos el piso vacío.' },
  { pregunta: '¿Tengo que pagar la reforma o los muebles?', respuesta: 'No. Pintura, decoración, mobiliario, wifi y suministros corren a nuestro cargo. Al terminar, tú eliges: te quedas los muebles o nos los llevamos.' },
  { pregunta: '¿En qué estado me devolvéis el piso?', respuesta: 'En el mismo estado o mejor que cuando lo recibimos, con el desgaste normal del uso.' },
  { pregunta: '¿Qué pisos aceptáis?', respuesta: 'Pisos de 3 habitaciones más salón como mínimo, en Zaragoza, Huesca o Logroño capital. Si el piso necesita una reforma grande, te proponemos el contrato de explotación.' },
  { pregunta: '¿Cuánto dura el contrato?', respuesta: 'Entre 5 y 10 años. Al terminar se renueva solo por periodos de un año, salvo que una de las partes avise antes.' },
  { pregunta: '¿Cuánto tardáis en darme una cifra?', respuesta: 'La valoración es gratuita y te respondemos en 24 horas.' },
]

const mesesCobro = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio']

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />

      {/* ═══ HERO — pantalla completa con foto de fondo ═══ */}
      <section className="relative z-[1] -mt-16 min-h-[100svh] lg:min-h-[92vh] flex flex-col justify-end lg:justify-center overflow-hidden bg-navy">
        {/* Foto de fondo con zoom al scroll */}
        <Image
          src="/hab-1.jpg"
          alt="Habitación puesta a punto por Renttia"
          fill
          priority
          sizes="100vw"
          className="object-cover parallax-img"
        />
        {/* Velos para legibilidad + fundido inferior hacia navy */}
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/80 to-navy/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/25 to-navy/50" />

        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-8 lg:pt-28 lg:pb-16">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 font-sans text-xs sm:text-sm font-medium text-white/90 fade-in backdrop-blur-sm">
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#F5C842' }} />
              Zaragoza, Huesca y Logroño
            </p>
            <h1 className="h1-hero text-white mt-6 [text-wrap:balance] fade-up">
              Gestión de alquileres con renta <span className="serif-italic" style={{ color: '#F5C842' }}>garantizada</span>
            </h1>
            <p className="font-sans text-white/90 text-lg sm:text-xl leading-relaxed mt-6 max-w-xl fade-up fade-up-delay-1">
              Somos el inquilino perfecto: firmamos el contrato contigo, cobras del 1 al 5 de cada mes y nos ocupamos de todo —puesta a punto, inquilinos e incidencias—.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4 fade-up fade-up-delay-2">
              <CTAButton texto="Solicitar valoración gratuita" className="btn-cta-gold w-full sm:w-auto" />
              <Link href="/#como-funciona" className="btn-outline-white w-full sm:w-auto">Ver cómo funciona</Link>
            </div>
            <dl className="mt-8 lg:mt-12 grid grid-cols-3 gap-2 sm:gap-3 max-w-xl fade-up fade-up-delay-3">
              {[
                { k: 'Cobras cada mes', v: 'Del 1 al 5', gold: true },
                { k: 'Coste para ti', v: '0 €', gold: false },
                { k: 'De contrato', v: '5-10 años', gold: false },
              ].map(s => (
                <div key={s.k} className="glass-card-dark rounded-2xl px-4 py-4">
                  <dd className="font-serif text-2xl sm:text-3xl font-semibold leading-none" style={s.gold ? { color: '#F5C842' } : { color: '#fff' }}>{s.v}</dd>
                  <dt className="font-sans text-xs text-white/75 mt-2">{s.k}</dt>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Pista de scroll: en el flujo en móvil, para no tapar las cifras */}
        <div className="relative z-[2] mt-8 mb-6 lg:mb-0 flex flex-col items-center gap-2 fade-in lg:absolute lg:bottom-6 lg:left-1/2 lg:-translate-x-1/2 lg:mt-0">
          <span className="font-sans text-[0.7rem] tracking-widest uppercase text-white/60">Descubre más</span>
          <span className="w-5 h-8 rounded-full border border-white/30 flex items-start justify-center p-1">
            <span className="w-1 h-2 rounded-full bg-white/70 animate-bounce" />
          </span>
        </div>
      </section>

      {/* ═══ MÓDULO DINÁMICO — Tu renta, cada mes ═══ */}
      <section className="fade-edges-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[0.95fr_1.05fr] gap-10 lg:gap-16 items-center">
          <Reveal>
            <span className="section-label">Renta garantizada</span>
            <h2 className="font-serif text-navy text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.05] [text-wrap:balance]">
              Cobra cada mes sin impagos, sin llamadas y sin papeleo
            </h2>
            <p className="font-sans text-slate-700 text-lg leading-relaxed mt-5 max-w-xl">
              Tu contrato es con Renttia, no con un particular. Te pagamos la renta pactada cada mes, esté el piso lleno o vacío, y si un inquilino no paga, lo reclamamos nosotros.
            </p>
            <ul className="mt-8 space-y-4">
              {razones.map(r => (
                <li key={r.t} className="flex gap-3">
                  <span className="mt-1 inline-flex items-center justify-center w-5 h-5 rounded-full shrink-0" style={{ backgroundColor: 'rgba(245,200,66,0.22)' }}>
                    <svg className="w-3 h-3" style={{ color: '#B8860B' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  <div>
                    <p className="font-sans font-semibold text-navy">{r.t}</p>
                    <p className="font-sans text-slate-600 text-sm leading-relaxed mt-0.5">{r.d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Tarjeta tipo resumen de cobros */}
          <Reveal delay={120}>
            <div className="glass-card rounded-3xl p-6 sm:p-8 bg-white/90">
              <div className="flex items-center justify-between border-b border-navy/10 pb-4">
                <div>
                  <p className="font-sans text-xs font-semibold text-slate-500">Resumen de tu renta</p>
                  <p className="font-serif text-navy text-xl font-semibold mt-0.5">Cobro puntual, mes a mes</p>
                </div>
                <span className="font-sans text-xs font-bold text-navy px-3 py-1.5 rounded-full" style={{ backgroundColor: 'rgba(245,200,66,0.25)' }}>Renta íntegra</span>
              </div>
              <ul className="mt-5 space-y-2.5">
                {mesesCobro.map(mes => (
                  <li key={mes} className="pay-row flex items-center justify-between rounded-xl bg-cream/70 px-4 py-3">
                    <span className="flex items-center gap-2.5 font-sans text-sm font-medium text-navy">
                      <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-green-500/15">
                        <svg className="w-3 h-3 text-green-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                      {mes}
                    </span>
                    <span className="font-sans text-xs font-semibold text-slate-500">Cobrado</span>
                  </li>
                ))}
              </ul>
              <p className="font-sans text-xs text-slate-500 mt-5 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#F5C842' }} />
                Renta garantizada por contrato. Tranquilidad real.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══ BANDA CINEMATOGRÁFICA — foto a sangre con parallax ═══ */}
      <section className="relative h-[70vh] min-h-[460px] overflow-hidden flex items-center">
        <Image
          src="/hab-comun.jpg"
          alt="Zona común de un piso gestionado por Renttia"
          fill
          sizes="100vw"
          className="object-cover parallax-img"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/60 to-navy/30" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[148px] bg-gradient-to-b from-navy to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[148px] bg-gradient-to-t from-navy to-transparent" />
        <Reveal className="relative max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="section-label" style={{ color: '#F5C842' }}>Cero preocupaciones</span>
            <p className="font-serif text-white text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.05] [text-wrap:balance] mt-1">
              Máxima tranquilidad frente a la inquiokupación
            </p>
            <p className="font-sans text-white/90 text-lg leading-relaxed mt-5 max-w-xl">
              Firmas tu contrato de alquiler con Renttia, no con el inquilino. Si el inquilino deja de pagar o no se va, lo resolvemos nosotros y tú sigues <span className="serif-italic" style={{ color: '#F5C842' }}>cobrando cada mes</span>.
            </p>
          </div>
        </Reveal>
      </section>

      {/* ═══ BENTO — Más que gestión ═══ */}
      <section className="fade-edges-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl mb-10 lg:mb-14">
            <span className="section-label">Por qué Renttia</span>
            <h2 className="font-serif text-navy text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.05] [text-wrap:balance] mt-1">
              Qué incluye la gestión integral de tu piso
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Celda foto grande */}
            <Reveal className="sm:col-span-2 lg:row-span-2 rounded-3xl overflow-hidden">
              <div className="group relative h-full min-h-[300px] lg:min-h-[420px] overflow-hidden rounded-3xl">
                <Image src="/hab-4.jpg" alt="Habitación revalorizada por Renttia" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                  <h3 className="font-serif text-white text-2xl sm:text-3xl font-semibold leading-snug [text-wrap:balance]">Revalorizamos tu piso, a nuestro cargo</h3>
                  <p className="font-sans text-white/85 text-sm sm:text-base leading-relaxed mt-2 max-w-md">Pintura, mobiliario, decoración y suministros. Lo ponemos a punto antes de entrar y lo mantenemos, sin coste para ti.</p>
                </div>
              </div>
            </Reveal>

            {/* 0 € comisiones */}
            <Reveal delay={60}>
              <div className="rounded-3xl bg-navy p-6 sm:p-8 flex flex-col gap-4 lg:h-full lg:min-h-[200px] lg:justify-between" style={{ backgroundImage: 'radial-gradient(ellipse at 100% 0%, rgba(245,200,66,0.18), transparent 60%)' }}>
                <p className="font-sans text-sm font-medium text-white/70">Comisiones para ti</p>
                <p className="font-serif text-white text-5xl sm:text-6xl font-semibold leading-none">0 €</p>
                <p className="font-sans text-white/80 text-sm">Cobras íntegra la renta pactada en el contrato.</p>
              </div>
            </Reveal>

            {/* Duración del contrato */}
            <Reveal delay={120}>
              <div className="rounded-3xl border border-navy/10 bg-cream p-6 sm:p-8 flex flex-col gap-4 lg:h-full lg:min-h-[200px] lg:justify-between">
                <p className="font-sans text-sm font-medium text-slate-500">Duración del contrato</p>
                <p className="font-serif text-5xl sm:text-6xl font-semibold leading-none" style={{ color: '#B8860B' }}>5-10 años</p>
                <p className="font-sans text-slate-600 text-sm">Al terminar, te devolvemos el piso igual o mejor.</p>
              </div>
            </Reveal>

            {/* Ciudades */}
            <Reveal delay={60} className="sm:col-span-2 lg:col-span-1">
              <div className="h-full rounded-3xl border border-navy/10 bg-white p-6 sm:p-8 shadow-[0_8px_32px_rgba(18,52,98,0.06)] min-h-[200px]">
                <p className="font-sans text-sm font-medium text-slate-500">Dónde operamos</p>
                <h2 className="font-serif text-navy text-xl font-semibold mt-1">Gestionamos alquileres en Zaragoza, Huesca y Logroño</h2>
                <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5">
                  {ciudadesPropietarios.map(c => (
                    <li key={c.slug}>
                      <Link href={`/${c.slug}`} className="group flex items-center gap-2 font-sans text-sm font-medium text-navy hover:text-cta transition-colors">
                        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: '#F5C842' }} />
                        <span className="group-hover:underline underline-offset-4">{c.ciudad}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            {/* Un solo interlocutor */}
            <Reveal delay={120} className="sm:col-span-2">
              <div className="h-full rounded-3xl border border-navy/10 bg-cream p-6 sm:p-8 min-h-[160px] flex flex-col justify-center">
                <h3 className="font-serif text-navy text-xl sm:text-2xl font-semibold leading-snug [text-wrap:balance]">Un único interlocutor: ni inquilinos, ni avales, ni scoring, ni llamadas</h3>
                <p className="font-sans text-slate-600 text-sm sm:text-base leading-relaxed mt-2 max-w-2xl">Firmas un solo contrato con Renttia. Nosotros seleccionamos a los residentes y gestionamos cada incidencia por ti.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ═══ CÓMO FUNCIONA — recorrido scrollytelling ═══ */}
      <ScrollyFunciona />

      {/* ═══ PUESTA A PUNTO — galería ═══ */}
      <section className="fade-edges-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="grid lg:grid-cols-[1.1fr_0.9fr] gap-6 lg:gap-16 items-end mb-10">
            <h2 className="font-serif text-navy text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.05] [text-wrap:balance]">
              Así queda tu piso cuando lo ponemos a punto
            </h2>
            <p className="font-sans text-slate-700 text-base sm:text-lg leading-relaxed">
              Equipamos y amueblamos cada habitación antes de entrar: cama, escritorio, armario, WIFI y suministros a nuestro cargo. Pintamos y decoramos según las tendencias actuales, sin coste para ti.
            </p>
          </Reveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {fotos.map((f, i) => (
              <Reveal key={f.src} delay={i * 70} className={`rounded-2xl ${f.clase}`}>
                <figure className="group relative h-full w-full overflow-hidden rounded-2xl min-h-[200px]">
                  <Image src={f.src} alt={f.alt} fill sizes="(max-width: 1024px) 50vw, 25vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.05]" />
                  <figcaption className="absolute left-3 bottom-3 bg-white/95 text-navy font-sans text-xs sm:text-sm font-semibold px-3 py-1.5 rounded-full">{f.label}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ COMPARATIVA — banda navy ═══ */}
      <section className="bg-navy py-20 sm:py-28 relative overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl mb-10 lg:mb-12">
            <span className="section-label" style={{ color: '#F5C842' }}>Comparativa</span>
            <h2 className="font-serif text-white text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.05] [text-wrap:balance] mt-1">
              Renttia frente al alquiler tradicional y al seguro de impago
            </h2>
            <p className="font-sans text-white/80 text-lg leading-relaxed mt-5">
              Hay tres formas de alquilar tu piso. Esto es lo que cambia en cada una.
            </p>
          </Reveal>
          <Reveal className="overflow-x-auto rounded-[1.5rem] border border-white/10 bg-white/[0.03]">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="font-sans text-xs font-bold uppercase tracking-widest text-white/50 p-4 sm:p-5">Qué comparar</th>
                  {comparativa.columnas.map((col, i) => (
                    <th key={col} className={`font-serif text-base sm:text-lg font-semibold p-4 sm:p-5 ${i === 2 ? 'text-navy' : 'text-white/70'}`} style={i === 2 ? { backgroundColor: '#F5C842' } : undefined}>
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparativa.filas.map((f, i) => (
                  <tr key={f.criterio} className={i % 2 === 1 ? 'bg-white/[0.03]' : ''}>
                    <th scope="row" className="font-sans text-sm font-semibold text-white p-4 sm:p-5 align-top">{f.criterio}</th>
                    <td className="font-sans text-sm text-white/60 leading-relaxed p-4 sm:p-5 align-top">{f.tradicional}</td>
                    <td className="font-sans text-sm text-white/60 leading-relaxed p-4 sm:p-5 align-top">{f.seguro}</td>
                    <td className="font-sans text-sm text-white font-medium leading-relaxed p-4 sm:p-5 align-top" style={{ backgroundColor: 'rgba(245,200,66,0.12)' }}>{f.renttia}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>

      {/* ═══ FAQ ═══ */}
      <section className="fade-edges-navy">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10 sm:mb-12">
            <span className="section-label">Preguntas frecuentes</span>
            <h2 className="font-serif text-navy text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.05] [text-wrap:balance] mt-1">
              Preguntas frecuentes sobre la gestión de alquileres
            </h2>
          </Reveal>
          <Reveal className="border border-navy/10 rounded-2xl sm:rounded-3xl px-5 sm:px-8 py-2">
            {faqsHome.map((faq, i) => (
              <details key={i} className="group border-b border-navy/10 last:border-0">
                <summary className="flex items-center justify-between py-5 cursor-pointer list-none gap-4">
                  <span className="font-serif text-navy text-base sm:text-lg font-normal">{faq.pregunta}</span>
                  <svg className="w-4 h-4 text-navy/40 shrink-0 group-open:rotate-180 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <p className="font-sans text-slate-700 text-base leading-relaxed pb-5 pr-6">
                  {faq.respuesta}
                  {i === 0 && (
                    <>
                      {' '}Explicamos <Link href="/blog/rent-to-rent-que-es-beneficios-propietario" className="underline underline-offset-4">qué es el rent to rent</Link>.
                    </>
                  )}
                </p>
              </details>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ═══ CIERRE ═══ */}
      <section className="bg-navy py-20 sm:py-28 relative overflow-hidden">
        <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[50rem] h-[50rem] rounded-full" style={{ background: 'radial-gradient(circle, rgba(245,200,66,0.12), transparent 60%)' }} />
        <Reveal className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="font-serif text-white text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.05] [text-wrap:balance]">
            Disfruta de una renta garantizada, <span className="serif-italic" style={{ color: '#F5C842' }}>sin llamadas y sin preocupaciones</span>
          </p>
          <p className="font-sans text-white/85 text-lg mt-6">Valoración gratuita. Respuesta en 24 horas. Sin compromiso.</p>
          <div className="mt-8 flex justify-center">
            <CTAButton texto="Solicitar valoración gratuita" className="btn-cta-gold" />
          </div>
          <p className="font-sans text-white/70 text-sm mt-4">Sin coste. Sin compromiso. Respuesta en 24 horas.</p>
        </Reveal>
      </section>
    </>
  )
}
