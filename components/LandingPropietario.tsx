import Image from 'next/image'
import Link from 'next/link'
import ContactForm from './ContactForm'
import Reveal from './Reveal'
import StickyCtaBar from './StickyCtaBar'
import Breadcrumbs from './Breadcrumbs'

interface LandingPropietarioProps {
  ciudad: string
  slug: string
  h1: string
  heroSubtitulo: string
  dolorTexto: string
  mercadoTexto: string
  heroImagen?: string
  fuente?: string
  comparativaH2?: string
  comparativaIntro?: string
  bullets?: string[]
  formTitulo?: string
  formTexto?: string
  dolorH2?: string
  dolores?: { titulo: string; texto: string }[]
  solucionH2?: string
  solucionTexto?: string
  ventajasCopy?: { titulo: string; texto: string }[]
  mercadoH2?: string
  mercadoCierre?: string
  faqExtra?: { pregunta: string; respuesta: string }
  eyebrow?: string
}

function getFaqs() {
  return [
    {
      pregunta: '¿Qué es Renttia y en qué se diferencia de una inmobiliaria?',
      respuesta: 'No somos una agencia ni buscamos inquilinos tradicionales. Renttia se convierte en tu único inquilino. Te pagamos el alquiler cada mes directamente como empresa y gestionamos el piso por completo, eliminando todos tus riesgos.',
    },
    {
      pregunta: '¿Cómo me garantizáis que cobraré mi alquiler todos los meses?',
      respuesta: 'Tu contrato es con Renttia, no con un particular. Te pagamos el día estipulado, esté el piso ocupado o vacío. Si surge cualquier problema de impago con los residentes, lo asumimos nosotros.',
    },
    {
      pregunta: '¿Qué pasa si un residente no paga?',
      respuesta: 'Ese es un problema exclusivamente nuestro. Tú sigues recibiendo tu renta íntegra cada mes según lo pactado.',
    },
    {
      pregunta: '¿Quién se encarga del mantenimiento y los desperfectos diarios?',
      respuesta: 'Nosotros nos ocupamos del mantenimiento ordinario, las reparaciones por uso y la limpieza periódica del piso. Nos interesa que la vivienda esté siempre en perfecto estado, por lo que mantendrá o mejorará su valor.',
    },
    {
      pregunta: '¿Cómo seleccionáis a las personas que van a vivir en mi piso?',
      respuesta: 'Filtramos de forma muy estricta a los residentes potenciales. Buscamos exclusivamente perfiles cualificados, solventes y con estancia temporal, como jóvenes profesionales, sanitarios o estudiantes.',
    },
    {
      pregunta: '¿Qué pasa si un residente causa problemas en la vivienda o con la comunidad de vecinos?',
      respuesta: 'Nosotros nos encargamos de la gestión, la sustitución del residente y cualquier inconveniente de forma rápida y sin que tú tengas que hacer nada.',
    },
    {
      pregunta: '¿Cómo recupero mi vivienda al finalizar el contrato?',
      respuesta: 'Al terminar el periodo acordado, te devolvemos las llaves con el piso en el mismo estado —o mejor— en el que nos lo entregaste, completamente limpio y listo.',
    },
  ]
}

// Comparativa cualitativa (sin cifras): alquiler tradicional vs seguro de impago vs Renttia.
const comparativa = {
  columnas: ['Alquiler tradicional', 'Seguro de impago', 'Renttia'],
  filas: [
    { criterio: 'Quién te paga la renta', tradicional: 'El inquilino, cuando puede y quiere', seguro: 'El inquilino; la aseguradora solo tras meses de impago y trámites', renttia: 'Renttia, como empresa, cada mes' },
    { criterio: 'Riesgo de impago', tradicional: 'Lo asumes tú', seguro: 'Cubierto en parte y con un límite de meses', renttia: 'Lo asumimos nosotros por completo' },
    { criterio: 'Inquiokupación', tradicional: 'Posible y difícil de resolver', seguro: 'No la evita; solo cubre rentas hasta cierto punto', renttia: 'Estancia temporal y acceso a las zonas comunes' },
    { criterio: 'Gestión de inquilinos y averías', tradicional: 'Tuya o de una inmobiliaria', seguro: 'Tuya', renttia: 'Nuestra: tú no recibes llamadas' },
    { criterio: 'Puesta a punto del piso', tradicional: 'A tu cargo', seguro: 'A tu cargo', renttia: 'A nuestro cargo, antes de entrar' },
    { criterio: 'Requisitos al inquilino (nóminas, avales)', tradicional: 'Los valoras tú', seguro: 'Scoring estricto; muchos inquilinos no lo pasan', renttia: 'Ninguno para ti: el contrato es con nosotros' },
  ],
}

const dolorPoints = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
      </svg>
    ),
    titulo: 'Impagos e incertidumbre',
    texto: 'La misma angustia cada mes: esperar la transferencia, reclamar, negociar.',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
      </svg>
    ),
    titulo: 'El riesgo de inquiokupación',
    texto: 'El inquilino deja de pagar pero no se va. Sin acceso a la propiedad ni recursos rápidos. Una pesadilla legal que ningún propietario debería vivir.',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75" />
      </svg>
    ),
    titulo: 'El piso vuelve destrozado',
    texto: 'Pintura, suelos, electrodomésticos. Cada rotación de inquilino te cuesta dinero en reformas. La pregunta siempre es la misma: ¿quién lo paga?',
  },
]

const ventajas = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    titulo: 'Cobras el día 1',
    texto: 'Te paga una empresa, no una persona. El día 1 entra la renta, haya habitaciones libres o no.',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
    titulo: 'Okupación fuera de tu contrato',
    texto: 'Quien entra lo hace por habitación y de paso. El acceso es a las zonas comunes.',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75" />
      </svg>
    ),
    titulo: 'Revalorizamos tu propiedad',
    texto: 'Lo acondicionamos y decoramos antes de entrar, sin coste para ti. Tu piso vale más cuando nos vamos.',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" />
      </svg>
    ),
    titulo: 'Gestionamos todo',
    texto: 'Filtramos residentes, resolvemos incidencias y gestionamos contratos. Tú no te enteras.',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
      </svg>
    ),
    titulo: 'Un solo contrato',
    texto: 'Firmamos tú y Renttia. Sin inquilinos en tu contrato, sin llamadas, sin gestiones.',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
    titulo: 'Suministros a nuestro cargo',
    texto: 'Luz, agua, gas, internet: todo a nuestro nombre desde el día de la firma.',
  },
]

// Estilos compartidos con la home, para que todas las páginas indexadas se vean iguales.
const GOLD = '#F5C842'
const GOLD_DARK = '#B8860B'
const H2_CLARO = 'font-serif text-navy text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.05] [text-wrap:balance]'
const H2_OSCURO = 'font-serif text-white text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.05] [text-wrap:balance]'

function Check({ claro = false }: { claro?: boolean }) {
  return (
    <span
      className="mt-0.5 inline-flex items-center justify-center w-5 h-5 rounded-full shrink-0"
      style={{ backgroundColor: claro ? 'rgba(245,200,66,0.22)' : 'rgba(245,200,66,0.18)' }}
    >
      <svg className="w-3 h-3" style={{ color: claro ? GOLD_DARK : GOLD }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
      </svg>
    </span>
  )
}

export default function LandingPropietario({
  ciudad,
  slug,
  h1,
  heroSubtitulo,
  dolorTexto,
  mercadoTexto,
  heroImagen = '/hab-5.jpg',
  fuente,
  comparativaH2,
  comparativaIntro,
  bullets,
  formTitulo,
  formTexto,
  dolorH2,
  dolores,
  solucionH2,
  solucionTexto,
  ventajasCopy,
  mercadoH2,
  mercadoCierre,
  faqExtra,
  eyebrow,
}: LandingPropietarioProps) {
  const faqs = [...(faqExtra ? [faqExtra] : []), ...getFaqs()]
  const bulletsFinal = bullets ?? [
    'Somos nosotros tu inquilino: firmamos, tú cobras',
    'Un solo contrato, de larga duración',
    'Acceso a las zonas comunes',
    'La puesta a punto, a nuestro cargo',
  ]
  const ventajasFinal = ventajas.map((v, i) => ({
    icon: v.icon,
    titulo: ventajasCopy?.[i]?.titulo ?? v.titulo,
    texto: ventajasCopy?.[i]?.texto ?? v.texto,
  }))

  return (
    <>
      <StickyCtaBar ciudad={ciudad} />

      {/* ═══ HERO — foto a pantalla completa, como la home ═══ */}
      <section className="relative z-[1] -mt-16 min-h-[100svh] lg:min-h-[92vh] flex items-center overflow-hidden bg-navy">
        <Image
          src={heroImagen}
          alt={`Habitación para la gestión de alquiler en ${ciudad}`}
          fill
          priority
          sizes="100vw"
          className="object-cover parallax-img"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-navy/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/25 to-navy/50" />

        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12 lg:pt-28 lg:pb-16">
          <div className="mb-6 fade-in">
            <Breadcrumbs items={[{ name: 'Gestión de alquileres con renta garantizada', href: '/' }, { name: `Gestión de alquiler en ${ciudad}`, href: `/gestion-alquiler-${slug}` }]} />
          </div>
          <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-14 items-center">
            {/* Copy */}
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 font-sans text-xs sm:text-sm font-medium text-white/90 fade-in backdrop-blur-sm">
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: GOLD }} />
                {eyebrow ?? `Tu inquilino perfecto · ${ciudad}`}
              </p>
              <h1 className="h1-hero text-white mt-6 [text-wrap:balance] fade-up">{h1}</h1>
              <p className="font-sans text-white/90 text-lg sm:text-xl leading-relaxed mt-6 max-w-xl fade-up fade-up-delay-1">
                {heroSubtitulo}
              </p>

              <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-5 fade-up fade-up-delay-2">
                <dl className="glass-card-dark rounded-2xl px-5 py-4 shrink-0">
                  <dd className="font-serif text-2xl sm:text-3xl font-semibold leading-none" style={{ color: GOLD }}>Día 1</dd>
                  <dt className="font-sans text-xs text-white/75 mt-2">Entra la renta</dt>
                </dl>
                <ul className="space-y-2.5">
                  {bulletsFinal.map(t => (
                    <li key={t} className="flex items-start gap-3">
                      <Check />
                      <span className="font-sans text-white/85 text-sm sm:text-base">{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Formulario */}
            <div
              id="contacto"
              className="bg-white rounded-3xl p-6 sm:p-8 scroll-mt-24 fade-up fade-up-delay-3"
              style={{ boxShadow: '0 0 0 1px rgba(18,52,98,0.10), 0 24px 60px rgba(0,0,0,0.28)' }}
            >
              <h2 className="font-serif text-navy text-2xl sm:text-3xl font-semibold tracking-tight leading-tight">
                {formTitulo ?? `¿Encaja tu piso en ${ciudad}?`}
              </h2>
              <p className="font-sans text-slate-600 text-sm mt-1.5 mb-5">
                {formTexto ?? 'Evaluamos tu piso sin coste. Respuesta en menos de 24 horas. Sin compromiso.'}
              </p>
              <ContactForm ciudad={slug} fuente={fuente ?? `landing-${slug}`} />
            </div>
          </div>
        </div>
      </section>

      {/* ═══ LO QUE TE PREOCUPA ═══ */}
      <section className="fade-edges-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl mb-10 lg:mb-14">
            <span className="section-label">Lo que te preocupa</span>
            <h2 className={`${H2_CLARO} mt-1`}>
              {dolorH2 ?? 'Los tres miedos de cualquier propietario y cómo los resolvemos'}
            </h2>
            <p className="font-sans text-slate-700 text-lg leading-relaxed mt-5 max-w-2xl">{dolorTexto}</p>
          </Reveal>
          <div className="grid sm:grid-cols-3 gap-4">
            {dolorPoints.map((d, i) => (
              <Reveal key={d.titulo} delay={i * 70}>
                <div className="h-full rounded-3xl border border-navy/10 bg-white p-6 sm:p-8 shadow-[0_8px_32px_rgba(18,52,98,0.06)]">
                  <div className="w-11 h-11 rounded-2xl bg-navy text-white flex items-center justify-center mb-5">
                    {d.icon}
                  </div>
                  <h3 className="font-serif text-navy text-xl sm:text-2xl font-semibold leading-snug [text-wrap:balance]">
                    {dolores?.[i]?.titulo ?? d.titulo}
                  </h3>
                  <p className="font-sans text-slate-600 text-sm sm:text-base leading-relaxed mt-2">
                    {dolores?.[i]?.texto ?? d.texto}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ BANDA CINEMATOGRÁFICA — cómo trabajamos ═══ */}
      <section className="relative min-h-[70vh] overflow-hidden flex items-center py-24">
        <Image
          src="/hab-comun.jpg"
          alt={`Zona común de un piso gestionado por Renttia en ${ciudad}`}
          fill
          sizes="100vw"
          className="object-cover parallax-img"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/65 to-navy/35" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[148px] bg-gradient-to-b from-navy to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[148px] bg-gradient-to-t from-navy to-transparent" />
        <Reveal className="relative max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="section-label" style={{ color: GOLD }}>La diferencia Renttia</span>
            <h2 className={`${H2_OSCURO} lg:text-6xl mt-1`}>
              {solucionH2 ?? `Cómo trabajamos en ${ciudad}`}
            </h2>
            <p className="font-sans text-white/90 text-lg leading-relaxed mt-5 max-w-xl">
              {solucionTexto ?? 'Firmamos el contrato contigo y pasamos a ser tu inquilino. La renta entra el día 1 y el día a día del piso lo llevamos nosotros.'}
            </p>
          </div>
        </Reveal>
      </section>

      {/* ═══ BENTO — qué incluye ═══ */}
      <section className="fade-edges-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Foto */}
            <Reveal className="sm:col-span-2 lg:col-span-1 lg:row-span-2 rounded-3xl overflow-hidden">
              <figure className="group relative h-full min-h-[280px] lg:min-h-[440px] overflow-hidden rounded-3xl">
                <Image src="/hab-4.jpg" alt={`Habitación puesta a punto por Renttia en ${ciudad}`} fill sizes="(max-width: 1024px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/10 to-transparent" />
                <figcaption className="absolute left-4 bottom-4 bg-white/95 text-navy font-sans text-xs sm:text-sm font-semibold px-3 py-1.5 rounded-full">
                  Así queda tu piso
                </figcaption>
              </figure>
            </Reveal>

            {ventajasFinal.map((v, i) => {
              const destacada = i === 0
              return (
                <Reveal key={v.titulo} delay={(i % 3) * 60} className={i === ventajasFinal.length - 1 ? 'lg:col-span-2' : ''}>
                  <div
                    className={`h-full rounded-3xl p-6 sm:p-7 flex flex-col gap-4 ${
                      destacada
                        ? 'bg-navy'
                        : i % 2 === 1
                          ? 'border border-navy/10 bg-cream'
                          : 'border border-navy/10 bg-white shadow-[0_8px_32px_rgba(18,52,98,0.06)]'
                    }`}
                    style={destacada ? { backgroundImage: 'radial-gradient(ellipse at 100% 0%, rgba(245,200,66,0.18), transparent 60%)' } : undefined}
                  >
                    <div
                      className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0"
                      style={destacada
                        ? { backgroundColor: 'rgba(245,200,66,0.18)', color: GOLD }
                        : { backgroundColor: 'rgba(245,200,66,0.22)', color: GOLD_DARK }}
                    >
                      {v.icon}
                    </div>
                    <div>
                      <h3 className={`font-serif text-xl sm:text-2xl font-semibold leading-snug [text-wrap:balance] ${destacada ? 'text-white' : 'text-navy'}`}>
                        {v.titulo}
                      </h3>
                      <p className={`font-sans text-sm sm:text-base leading-relaxed mt-2 ${destacada ? 'text-white/80' : 'text-slate-600'}`}>
                        {v.texto}
                      </p>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* ═══ MERCADO LOCAL — banda navy con foto ═══ */}
      <section className="bg-navy py-16 sm:py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-16 items-center">
          <Reveal>
            <span className="section-label" style={{ color: GOLD }}>Mercado local</span>
            <h2 className={`${H2_OSCURO} mt-1`}>{mercadoH2 ?? `El alquiler en ${ciudad}`}</h2>
            <p className="font-sans text-white/85 text-lg leading-relaxed mt-5">{mercadoTexto}</p>
            {mercadoCierre && (
              <p className="font-sans text-white/85 text-base leading-relaxed mt-4">{mercadoCierre}</p>
            )}
            <p className="font-sans text-white/85 text-base leading-relaxed mt-4">
              Antes de decidir, lee la{' '}
              <Link href="/blog/ley-de-vivienda-alquiler" className="underline underline-offset-4 decoration-white/40 hover:text-white">
                ley de vivienda y alquiler
              </Link>
              .
            </p>
            <a href="#contacto" className="btn-cta-gold w-full sm:w-auto mt-8">
              Consulta si tu piso encaja →
            </a>
          </Reveal>
          <Reveal delay={120} className="reveal-clip">
            <div className="relative w-full aspect-[4/3] lg:aspect-[4/5] max-h-[70vh] rounded-3xl overflow-hidden ring-1 ring-white/10">
              <Image src="/hab-escritorio.jpg" alt={`Habitación con zona de estudio en un piso de Renttia en ${ciudad}`} fill sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══ COMPARATIVA ═══ */}
      <section className="fade-top-navy pb-12 sm:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl mb-10 lg:mb-12">
            <span className="section-label">Comparativa</span>
            <h2 className={`${H2_CLARO} mt-1`}>
              {comparativaH2 ?? `Renttia frente a otras opciones en ${ciudad}`}
            </h2>
            <p className="font-sans text-slate-700 text-lg leading-relaxed mt-5">
              {comparativaIntro ?? 'El alquiler tradicional te deja el riesgo a ti. Un seguro de impago llega tarde y con condiciones. Con Renttia, el contrato es con nosotros y la renta llega cada mes.'}
            </p>
          </Reveal>
          <Reveal className="overflow-x-auto rounded-[1.5rem] border border-navy/10 bg-white shadow-[0_8px_32px_rgba(18,52,98,0.08)]">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-b border-navy/10">
                  <th className="font-sans text-xs font-bold uppercase tracking-widest text-navy/50 p-4 sm:p-5">Qué comparar</th>
                  {comparativa.columnas.map((col, i) => (
                    <th
                      key={col}
                      className={`font-serif text-base sm:text-lg font-semibold p-4 sm:p-5 ${i === 2 ? 'text-navy' : 'text-navy/60'}`}
                      style={i === 2 ? { backgroundColor: GOLD } : undefined}
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparativa.filas.map((f, i) => (
                  <tr key={f.criterio} className={i % 2 === 1 ? 'bg-cream' : ''}>
                    <th scope="row" className="font-sans text-sm font-semibold text-navy p-4 sm:p-5 align-top">{f.criterio}</th>
                    <td className="font-sans text-sm text-slate-500 leading-relaxed p-4 sm:p-5 align-top">{f.tradicional}</td>
                    <td className="font-sans text-sm text-slate-500 leading-relaxed p-4 sm:p-5 align-top">{f.seguro}</td>
                    <td className="font-sans text-sm text-navy font-medium leading-relaxed p-4 sm:p-5 align-top" style={{ backgroundColor: 'rgba(245,200,66,0.14)' }}>{f.renttia}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>

      {/* ═══ FAQ ═══ */}
      <section className="fade-bottom-navy pt-8 sm:pt-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10 sm:mb-12">
            <span className="section-label">Preguntas frecuentes</span>
            <h2 className={`${H2_CLARO} mt-1`}>
              Preguntas frecuentes de propietarios en {ciudad}
            </h2>
          </Reveal>
          <Reveal className="border border-navy/10 rounded-2xl sm:rounded-3xl px-5 sm:px-8 py-2 bg-white/60">
            {faqs.map((faq, i) => (
              <details key={i} className="group border-b border-navy/10 last:border-0">
                <summary className="flex items-center justify-between py-5 cursor-pointer list-none gap-4">
                  <span className="font-serif text-navy text-base sm:text-lg font-semibold">{faq.pregunta}</span>
                  <svg className="w-4 h-4 text-navy/40 shrink-0 group-open:rotate-180 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <p className="font-sans text-slate-700 text-base leading-relaxed pb-5 pr-6">{faq.respuesta}</p>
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
            Tu piso en {ciudad}, <span className="serif-italic" style={{ color: GOLD }}>la renta el día 1</span>
          </p>
          <p className="font-sans text-white/85 text-lg mt-6">Valoración gratuita. Respuesta en 24 horas. Sin compromiso.</p>
          <div className="mt-8 flex justify-center">
            <a href="#contacto" className="btn-cta-gold">Solicitar valoración gratuita</a>
          </div>
        </Reveal>
      </section>
    </>
  )
}
