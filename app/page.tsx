import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import ReviewsTicker from '@/components/ReviewsTicker'
import CTAButton from '@/components/CTAButton'
import Reveal from '@/components/Reveal'
import CountUp from '@/components/CountUp'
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
    'Gestión de alquileres en Zaragoza, Huesca, Logroño y Burgos: firmamos contigo, cobras cada mes y nos ocupamos de todo. Pide tu valoración gratuita.',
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
    pisos: 3, ocupacion: '94%',
    imagen: '/hab-comun.jpg',
    titulo: 'Gestión y supervisión de viviendas en Zaragoza',
  },
  {
    ciudad: 'Huesca', slug: 'gestion-alquiler-huesca',
    descripcion: 'Pioneros en gestión de pisos compartidos en Huesca. Mercado con alta demanda y poca oferta.',
    pisos: 9, ocupacion: '89%',
    imagen: '/hab-4.jpg',
    titulo: 'Cobertura y protección para propietarios en Huesca',
  },
  {
    ciudad: 'Logroño', slug: 'gestion-alquiler-logrono',
    descripcion: 'Nueva ciudad en expansión. Alta demanda de alquiler compartido y poca oferta de calidad gestionada.',
    pisos: 0, ocupacion: '—',
    imagen: '/hab-escritorio.jpg',
    titulo: 'Nueva ciudad: gestión de pisos compartidos en Logroño',
  },
  {
    ciudad: 'Burgos', slug: 'gestion-alquiler-burgos',
    descripcion: 'Llegamos a Burgos. Si tienes un piso de 3 habitaciones, más el salón, lo vemos contigo.',
    pisos: 0, ocupacion: '—',
    imagen: '/hab-armario.jpg',
    titulo: 'Gestión de pisos compartidos en Burgos',
  },
]

const razones = [
  {
    t: 'Cobro puntual de la renta del 1 al 5 de cada mes',
    d: 'Sin esperas. La renta llega a su cuenta en los primeros días del mes, siempre.',
  },
  {
    t: 'Sin llamadas de inquilinos',
    d: 'Renttia es su único interlocutor. Averías, incidencias, rotaciones. Usted no recibe ninguna llamada.',
  },
  {
    t: 'Piso devuelto en perfecto estado',
    d: 'Lo ponemos a punto antes de empezar, sin coste para usted. Lo mantenemos durante el contrato. Se lo devolvemos igual o mejor.',
  },
]

const fotos = [
  { src: '/hab-1.jpg', alt: 'Habitación con cama y escritorio para estudiante', label: 'Cama y escritorio', clase: 'lg:col-span-2 lg:row-span-2 min-h-[280px] lg:min-h-[560px]' },
  { src: '/hab-escritorio.jpg', alt: 'Escritorio de estudio en habitación', label: 'Zona de trabajo', clase: 'min-h-[200px]' },
  { src: '/hab-armario.jpg', alt: 'Armario y almacenaje en habitación', label: 'Armario', clase: 'min-h-[200px]' },
  { src: '/hab-comun.jpg', alt: 'Zona común del piso compartido', label: 'Zonas comunes', clase: 'lg:col-span-2 min-h-[220px]' },
]

// Comparativa cualitativa (sin cifras): alquiler tradicional vs seguro de impago vs Renttia.
const comparativa = {
  columnas: ['Alquiler tradicional', 'Seguro de impago', 'Renttia'],
  filas: [
    { criterio: 'Quién te paga la renta', tradicional: 'El inquilino, cuando puede y quiere', seguro: 'El inquilino; la aseguradora solo tras meses de impago y trámites', renttia: 'Renttia, como empresa, cada mes' },
    { criterio: 'Riesgo de impago', tradicional: 'Lo asumes tú', seguro: 'Cubierto en parte y con un límite de meses', renttia: 'Lo asumimos nosotros por completo' },
    { criterio: 'Inquiokupación', tradicional: 'Posible y difícil de resolver', seguro: 'No la evita; solo cubre rentas hasta cierto punto', renttia: 'Imposible: tenemos acceso permanente a la vivienda' },
    { criterio: 'Gestión de inquilinos y averías', tradicional: 'Tuya o de una inmobiliaria con comisión', seguro: 'Tuya', renttia: 'Nuestra: tú no recibes llamadas' },
    { criterio: 'Puesta a punto del piso', tradicional: 'A tu cargo', seguro: 'A tu cargo', renttia: 'A nuestro cargo, antes de entrar' },
    { criterio: 'Requisitos al inquilino (nóminas, avales)', tradicional: 'Los valoras tú', seguro: 'Scoring estricto; muchos inquilinos no lo pasan', renttia: 'Ninguno para ti: el contrato es con nosotros' },
    { criterio: 'Comisiones para el propietario', tradicional: 'Según la inmobiliaria', seguro: 'Prima anual del seguro', renttia: 'Ninguna: cobras la renta íntegra' },
  ],
}

const faqsHome = [
  {
    pregunta: '¿Qué es la gestión de alquileres de Renttia y en qué se diferencia de una inmobiliaria?',
    respuesta: 'No somos una agencia que busca inquilinos y te cobra una comisión: nos convertimos en tu inquilino. Firmamos el contrato contigo como empresa, te pagamos la renta cada mes y gestionamos el piso de principio a fin.',
  },
  {
    pregunta: '¿Cómo garantizáis que cobraré mi alquiler cada mes?',
    respuesta: 'Tu contrato es con Renttia, no con un particular. Te pagamos el día acordado, esté el piso ocupado o vacío. Si surge un impago con los residentes, lo asumimos nosotros.',
  },
  {
    pregunta: '¿Tiene algún coste o comisión para el propietario?',
    respuesta: 'No cobramos comisiones de gestión ni cuotas al propietario. Recibes íntegra en tu cuenta la renta pactada en el contrato.',
  },
  {
    pregunta: '¿Quién se encarga de las averías y el mantenimiento?',
    respuesta: 'Nosotros. Gestionamos el mantenimiento ordinario, las reparaciones por uso y la relación con los residentes. Tú no recibes llamadas.',
  },
  {
    pregunta: '¿En qué ciudades gestionáis alquileres?',
    respuesta: 'Trabajamos en Zaragoza, Huesca, Logroño y Burgos.',
  },
  {
    pregunta: '¿Cómo recupero mi piso al terminar el contrato?',
    respuesta: 'Te devolvemos las llaves con el piso en el mismo estado —o mejor— en el que nos lo entregaste, limpio y listo.',
  },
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
              Zaragoza, Huesca, Logroño y Burgos
            </p>
            <h1 className="h1-hero text-white mt-6 [text-wrap:balance] fade-up">
              Gestión de alquileres con renta <span className="serif-italic" style={{ color: '#F5C842' }}>garantizada</span>
            </h1>
            <p className="font-sans text-white/90 text-lg sm:text-xl leading-relaxed mt-6 max-w-xl fade-up fade-up-delay-1">
              Somos el inquilino perfecto: firmamos el contrato contigo, cobras el día 1 de cada mes y nos ocupamos de todo —puesta a punto, inquilinos e incidencias—.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4 fade-up fade-up-delay-2">
              <CTAButton texto="Solicitar valoración gratuita" className="btn-cta-gold w-full sm:w-auto" />
              <Link href="/#como-funciona" className="btn-outline-white w-full sm:w-auto">Ver cómo funciona</Link>
            </div>
            <dl className="mt-8 lg:mt-12 grid grid-cols-3 gap-2 sm:gap-3 max-w-xl fade-up fade-up-delay-3">
              {[
                { k: 'Impagos en 1 año', v: '0 €', gold: false },
                { k: 'Ocupación media', v: '93%', gold: true },
                { k: 'Entra la renta', v: 'Día 1', gold: false },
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

      {/* ═══ MÓDULO DINÁMICO — Tu renta, cada día 1 ═══ */}
      <section className="fade-edges-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[0.95fr_1.05fr] gap-10 lg:gap-16 items-center">
          <Reveal>
            <span className="section-label">Renta garantizada</span>
            <h2 className="font-serif text-navy text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.05] [text-wrap:balance]">
              Cobra cada mes sin impagos, sin llamadas y sin papeleo
            </h2>
            <p className="font-sans text-slate-700 text-lg leading-relaxed mt-5 max-w-xl">
              Tu contrato es con Renttia, no con un particular. Te pagamos puntualmente, esté el piso lleno o vacío, y el riesgo de impago lo asumimos nosotros.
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
                <span className="font-sans text-xs font-bold text-navy px-3 py-1.5 rounded-full" style={{ backgroundColor: 'rgba(245,200,66,0.25)' }}>93% ocupación</span>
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
                    <span className="font-sans text-xs font-semibold text-slate-500">Cobrado · Día 1</span>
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
            <h2 className="font-serif text-white text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.05] [text-wrap:balance] mt-1">
              Máxima tranquilidad frente a la inquiokupación
            </h2>
            <p className="font-sans text-white/90 text-lg leading-relaxed mt-5 max-w-xl">
              Firmas tu contrato de alquiler con Renttia, no con el inquilino. Te olvidas de cualquier preocupación y recibes tu renta <span className="serif-italic" style={{ color: '#F5C842' }}>el día uno</span>.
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

            {/* 0 € impagos */}
            <Reveal delay={60}>
              <div className="rounded-3xl bg-navy p-6 sm:p-8 flex flex-col gap-4 lg:h-full lg:min-h-[200px] lg:justify-between" style={{ backgroundImage: 'radial-gradient(ellipse at 100% 0%, rgba(245,200,66,0.18), transparent 60%)' }}>
                <p className="font-sans text-sm font-medium text-white/70">Impagos en 1 año</p>
                <p className="font-serif text-white text-5xl sm:text-6xl font-semibold leading-none">0 €</p>
                <p className="font-sans text-white/80 text-sm">El riesgo lo asumimos nosotros, no tú.</p>
              </div>
            </Reveal>

            {/* 93% ocupación */}
            <Reveal delay={120}>
              <div className="rounded-3xl border border-navy/10 bg-cream p-6 sm:p-8 flex flex-col gap-4 lg:h-full lg:min-h-[200px] lg:justify-between">
                <p className="font-sans text-sm font-medium text-slate-500">Ocupación media</p>
                <CountUp end={93} suffix="%" className="font-serif text-5xl sm:text-6xl font-semibold leading-none" style={{ color: '#B8860B' }} />
                <p className="font-sans text-slate-600 text-sm">Nuestros pisos se alquilan y se mantienen llenos.</p>
              </div>
            </Reveal>

            {/* Ciudades */}
            <Reveal delay={60} className="sm:col-span-2 lg:col-span-1">
              <div className="h-full rounded-3xl border border-navy/10 bg-white p-6 sm:p-8 shadow-[0_8px_32px_rgba(18,52,98,0.06)] min-h-[200px]">
                <p className="font-sans text-sm font-medium text-slate-500">Dónde operamos</p>
                <h2 className="font-serif text-navy text-xl font-semibold mt-1">Gestionamos alquileres en Zaragoza, Huesca, Logroño y Burgos</h2>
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
              Un seguro de impago te cubre tarde y con condiciones; el alquiler tradicional te deja todo el riesgo a ti. Con Renttia, el contrato es con nosotros y la renta llega cada mes.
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

      <ReviewsTicker />

      {/* ═══ FAQ ═══ */}
      <section className="fade-bottom-navy pt-16 sm:pt-24">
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
          <h2 className="font-serif text-white text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.05] [text-wrap:balance]">
            Disfruta de una renta garantizada, <span className="serif-italic" style={{ color: '#F5C842' }}>sin llamadas y sin preocupaciones</span>
          </h2>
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
