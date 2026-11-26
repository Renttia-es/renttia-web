'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import Image from 'next/image'
import Reveal from '@/components/Reveal'
import GuiaModal from '@/components/guia/GuiaModal'

/* ── Analítica: empuja a dataLayer y al pixel de Meta si están presentes ── */
type TrackParams = Record<string, string | number | boolean | undefined>
function track(event: string, params: TrackParams = {}) {
  if (typeof window === 'undefined') return
  const w = window as unknown as {
    dataLayer?: unknown[]
    fbq?: (...args: unknown[]) => void
  }
  w.dataLayer = w.dataLayer || []
  w.dataLayer.push({ event, ...params })
  if (typeof w.fbq === 'function') w.fbq('trackCustom', event, params)
}

/* ── Índice ─────────────────────────────────────────────────────────────── */
const toc = [
  { id: 'reparaciones', n: '1', q: '¿Quién paga las reparaciones?', art: 'art. 21 LAU' },
  { id: 'fianza', n: '2', q: '¿Qué puedo descontar de la fianza?', art: 'art. 36 LAU' },
  { id: 'entrar', n: '3', q: '¿Puedo entrar en mi piso?', art: 'art. 18 CE' },
  { id: 'recuperar', n: '4', q: '¿Puedo recuperarlo para mi familia?', art: 'art. 9 LAU' },
  { id: 'subarriendo', n: '5', q: '¿Puede alquilar una habitación?', art: 'art. 8 LAU' },
  { id: 'checklist', n: '✓', q: 'Lista antes de firmar', art: '' },
  { id: 'renttia', n: 'R', q: 'Cómo trabajamos en Renttia', art: '' },
]

/* ── Capítulos (textos legales verbatim, sin alterar) ───────────────────── */
type Rule = { ok: boolean; content: ReactNode }
type Chapter = {
  num: string
  id: string
  title: string
  img: string
  imgAlt: string
  scene: ReactNode
  answer: string
  rules: Rule[]
  tip?: { label: string; text: string }
  law: string
}

const chapters: Chapter[] = [
  {
    num: '1',
    id: 'reparaciones',
    title: '¿Quién paga las reparaciones?',
    img: '/guia/cap1-caldera.webp',
    imgAlt: 'Rita y Fermín junto a la caldera',
    scene: <>a Rita le explota la caldera. Tiene quince años. Fermín solo dice «depende»… y Rita lo odia.</>,
    answer: 'Depende de por qué se ha roto.',
    rules: [
      { ok: true, content: <><b>Lo que se rompe por viejo lo paga el propietario:</b> la caldera antigua, tuberías oxidadas, la instalación eléctrica. Tienes que mantener el piso habitable.</> },
      { ok: false, content: <><b>Lo que rompe el inquilino (o sus visitas) lo paga él.</b> Y si hay daños, le toca a él demostrar que no fue culpa suya.</> },
      { ok: false, content: <><b>Las pequeñas reparaciones del día a día</b> (una bombilla, la goma del grifo) también son suyas.</> },
      { ok: true, content: <>Si se rompe algo gordo, <b>tiene que avisarte cuanto antes</b> y dejarte comprobarlo.</> },
      { ok: true, content: <>Tiene que aguantar las obras urgentes, pero <b>si duran más de 20 días, le bajas el alquiler</b> en proporción a la parte de la casa que no pueda usar.</> },
    ],
    tip: { label: '¿Y el seguro del hogar?', text: 'Mira tu póliza: suele cubrir los daños que cause la avería (el agua en el suelo, el vecino de abajo), no cambiar una caldera que ha muerto de vieja.' },
    law: 'Base legal: art. 21 de la Ley de Arrendamientos Urbanos (LAU) y arts. 1563 y 1564 del Código Civil.',
  },
  {
    num: '2',
    id: 'fianza',
    title: '¿Qué puedo descontar de la fianza?',
    img: '/guia/cap2-fianza.webp',
    imgAlt: 'Rita y Fermín al final del contrato',
    scene: <>Iker devuelve las llaves y pide su fianza. Rita pregunta si se la puede quedar. «¿Toda? No.»</>,
    answer: 'Solo lo que el inquilino te deba.',
    rules: [
      { ok: true, content: <><b>Se descuenta:</b> alquiler sin pagar y daños que haya hecho él (el agujero para la tele).</> },
      { ok: false, content: <><b>No se descuenta:</b> el desgaste normal por el paso del tiempo (la pintura vieja).</> },
      { ok: true, content: <>En vivienda, la fianza legal es de <b>un mes de renta</b>.</> },
      { ok: false, content: <><b>Tienes un mes</b> desde que te devuelve las llaves. Si te pasas, lo que debas devolver genera intereses.</> },
    ],
    tip: { label: 'Truco:', text: 'fotos de todo al entrar y al salir, con fecha y firmadas por los dos. Sin pruebas, discutir daños es muy difícil. Y en muchas comunidades hay que depositar la fianza en un organismo público: consulta la norma de la tuya.' },
    law: 'Base legal: art. 36 LAU.',
  },
  {
    num: '3',
    id: 'entrar',
    title: '¿Puedo entrar en mi piso alquilado?',
    img: '/guia/portada-trio.webp',
    imgAlt: 'Rita, Fermín e Iker en el rellano',
    scene: <>Rita quiere entrar «un momentito, a ver cómo tiene el piso». Tiene llave. Iker abre en pijama.</>,
    answer: 'Sin su permiso, no. Aunque tengas llave.',
    rules: [
      { ok: false, content: <>Es tu piso, pero <b>ahora es su casa</b>, y la casa de cada uno está protegida por la Constitución.</> },
      { ok: false, content: <>Entrar sin permiso, aunque sea «para mirar», <b>puede ser allanamiento de morada</b>, que es delito.</> },
      { ok: true, content: <>Si hay una avería, él tiene que avisarte y <b>dejarte comprobarla</b>. Pero quedando antes.</> },
    ],
    tip: { label: 'Cómo hacerlo bien:', text: '«Iker, ¿te viene bien el jueves a las cinco?». Mejor por escrito (un WhatsApp vale) y con una razón concreta.' },
    law: 'Base legal: art. 18.2 de la Constitución, art. 202 del Código Penal y art. 21.3 LAU.',
  },
  {
    num: '4',
    id: 'recuperar',
    title: '¿Puedo recuperar el piso para mi familia?',
    img: '/guia/cap4-familia.webp',
    imgAlt: 'Rita con el móvil en Zaragoza',
    scene: <>la hija de Rita vuelve a Zaragoza y Rita quiere darle el piso de Iker. «¿Y lo pusiste en el contrato?»</>,
    answer: 'Solo si lo pusiste en el contrato al firmarlo.',
    rules: [
      { ok: false, content: <><b>Si no lo escribiste</b>, el inquilino puede quedarse hasta cinco años (siete si el propietario es una empresa).</> },
      { ok: true, content: <><b>Si lo pusiste:</b> puedes pedirlo para ti o para tus familiares de primer grado (padres o hijos), pasado el primer año y avisando con dos meses de antelación.</> },
      { ok: false, content: <><b>Si en tres meses tu familiar no vive allí</b>, el inquilino puede volver al piso o pedirte una indemnización.</> },
    ],
    tip: { label: 'Consejo:', text: 'si crees que algún día puedes necesitar el piso, añade esa cláusula al firmar. Hacerlo después ya no sirve.' },
    law: 'Base legal: art. 9 LAU.',
  },
  {
    num: '5',
    id: 'subarriendo',
    title: '¿Puede mi inquilino alquilar una habitación?',
    img: '/guia/cap5-habitacion.webp',
    imgAlt: 'Rita y Fermín con un turista en Pamplona',
    scene: <>casco viejo de Pamplona, 23:47. Un turista con mochila llama al timbre de Iker: «I booked the room?».</>,
    answer: 'Solo con tu permiso por escrito.',
    rules: [
      { ok: false, content: <><b>Sin tu permiso por escrito, no puede</b>, ni siquiera una habitación.</> },
      { ok: true, content: <>Con permiso, <b>solo una parte del piso</b>, nunca entero.</> },
      { ok: false, content: <><b>No puede cobrar más</b> de lo que él te paga a ti (nada de 40 € la noche).</> },
      { ok: true, content: <>Si subarrienda sin tu permiso, <b>puedes resolver el contrato</b>, es decir, darlo por terminado.</> },
    ],
    law: 'Base legal: arts. 8.2 y 27.2.c LAU.',
  },
]

const checklistItems: ReactNode[] = [
  <><b>Contrato por escrito</b>, con todo lo pactado: renta, duración, quién paga qué.</>,
  <><b>Cláusula de necesidad</b> si crees que puedes necesitar el piso para tu familia.</>,
  <><b>Inventario con fotos</b>, fechado y firmado por los dos.</>,
  <><b>Fianza de un mes</b>, depositada donde lo exija tu comunidad.</>,
  <><b>Seguro del hogar</b> revisado: qué cubre y qué no.</>,
  <><b>Revisión de caldera, electricidad y tuberías</b>, que lo viejo es cosa tuya.</>,
  <><b>Avisos siempre por escrito</b>: visitas, obras, subarriendos, fin de contrato.</>,
]

const pasos = [
  { b: 'Firmamos un contrato de varios años contigo', s: 'Tu interlocutor es Renttia, no un inquilino distinto cada temporada.' },
  { b: 'Ponemos el piso a punto', s: 'Si hace falta, reforma y amueblado para que se alquile bien.' },
  { b: 'Buscamos y filtramos a los inquilinos', s: 'Selección, contratos, entradas y salidas: lo hacemos nosotros.' },
  { b: 'Cobras una renta fija cada mes', s: 'Garantizada, la misma cada mes, sin depender de si el piso está ocupado.' },
  { b: 'Nos encargamos del mantenimiento y las averías', s: 'Cuando a Rita le explota la caldera, llama a Fermín. Tú igual.' },
]

const comparativa = [
  { k: 'Cuándo cobras', sin: 'Si el inquilino paga y el piso está ocupado', con: 'Renta fija cada mes' },
  { k: 'Buscar inquilino', sin: 'Tú, o pagas a una agencia cada vez', con: 'Nosotros' },
  { k: 'Averías y llamadas', sin: 'Tú', con: 'Nosotros' },
  { k: 'Puesta a punto', sin: 'Tú', con: 'Nosotros, si hace falta' },
  { k: 'Contrato', sin: 'Con cada inquilino', con: 'Uno, con Renttia, de varios años' },
]

const CHECK_KEY = 'guia-checklist'
const THEME_KEY = 'guia-theme'

function CheckMark() {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" d="M16.7 5.3a1 1 0 010 1.4l-8 8a1 1 0 01-1.4 0l-4-4a1 1 0 111.4-1.4L8 12.6l7.3-7.3a1 1 0 011.4 0z" clipRule="evenodd" />
    </svg>
  )
}

export default function GuiaEbook() {
  const rootRef = useRef<HTMLDivElement>(null)
  const fillRef = useRef<HTMLDivElement>(null)
  const utmRef = useRef<Record<string, string>>({})
  const fired = useRef<{ p50: boolean; p100: boolean }>({ p50: false, p100: false })

  const [checked, setChecked] = useState<boolean[]>(() => checklistItems.map(() => false))
  const [activeId, setActiveId] = useState<string>('reparaciones')
  const [theme, setTheme] = useState<'light' | 'dark' | null>(null)
  const [mounted, setMounted] = useState(false)

  /* Vista de página + UTM + hidratación de estado */
  useEffect(() => {
    setMounted(true)

    // UTM: conservamos los parámetros de campaña para la conversión
    const sp = new URLSearchParams(window.location.search)
    const utm: Record<string, string> = {}
    sp.forEach((v, k) => {
      if (k.startsWith('utm_') || k === 'fbclid' || k === 'gclid') utm[k] = v
    })
    utmRef.current = utm

    track('guia_view', { ...utm })

    // Checklist desde localStorage
    try {
      const raw = localStorage.getItem(CHECK_KEY)
      if (raw) {
        const saved = JSON.parse(raw) as boolean[]
        if (Array.isArray(saved) && saved.length === checklistItems.length) setChecked(saved)
      }
    } catch { /* ignore */ }

    // Tema guardado
    try {
      const t = localStorage.getItem(THEME_KEY)
      if (t === 'light' || t === 'dark') setTheme(t)
    } catch { /* ignore */ }
  }, [])

  /* Barra de progreso + profundidad de scroll (50 % y 100 %) */
  useEffect(() => {
    let raf = 0
    const onScroll = () => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        raf = 0
        const doc = document.documentElement
        const max = doc.scrollHeight - doc.clientHeight
        const pct = max > 0 ? Math.min(1, doc.scrollTop / max) : 0
        if (fillRef.current) fillRef.current.style.width = `${(pct * 100).toFixed(2)}%`
        if (!fired.current.p50 && pct >= 0.5) {
          fired.current.p50 = true
          track('guia_scroll_50', { ...utmRef.current })
        }
        if (!fired.current.p100 && pct >= 0.98) {
          fired.current.p100 = true
          track('guia_scroll_100', { ...utmRef.current })
        }
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  /* Capítulo activo para el índice lateral */
  useEffect(() => {
    const ids = toc.map(t => t.id)
    const els = ids
      .map(id => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el)
    if (!els.length) return
    const io = new IntersectionObserver(
      entries => {
        const visible = entries
          .filter(e => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActiveId(visible[0].target.id)
      },
      { rootMargin: '-35% 0px -60% 0px', threshold: 0 },
    )
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  const toggleCheck = (i: number) => {
    setChecked(prev => {
      const next = prev.slice()
      next[i] = !next[i]
      try { localStorage.setItem(CHECK_KEY, JSON.stringify(next)) } catch { /* ignore */ }
      return next
    })
  }

  const effectiveDark = mounted
    ? (theme ? theme === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches)
    : false

  const toggleTheme = () => {
    const next: 'light' | 'dark' = effectiveDark ? 'light' : 'dark'
    setTheme(next)
    try { localStorage.setItem(THEME_KEY, next) } catch { /* ignore */ }
  }

  const onTocClick = (id: string) => track('guia_indice_click', { capitulo: id })

  const onCtaClick = () => {
    track('guia_cta_click', { ...utmRef.current })
    window.dispatchEvent(new CustomEvent('renttia:open-modal', {
      detail: { source: 'guia', ...utmRef.current },
    }))
  }

  return (
    <div className="guia-root" ref={rootRef} data-theme={mounted && theme ? theme : undefined}>
      {/* Barra de progreso de lectura */}
      <div className="g-progress" aria-hidden="true">
        <div className="g-progress-fill" ref={fillRef} />
      </div>

      {/* Botón de modo oscuro */}
      <button
        type="button"
        className="g-theme-toggle"
        onClick={toggleTheme}
        aria-pressed={effectiveDark}
        aria-label={effectiveDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
      >
        {effectiveDark ? (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <circle cx="12" cy="12" r="4" /><path strokeLinecap="round" d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z" />
          </svg>
        )}
      </button>

      {/* Índice lateral fijo (escritorio ≥ 1100px) */}
      <nav className="g-toc-side" aria-label="Índice lateral">
        <ol>
          {toc.map(t => (
            <li key={t.id}>
              <a href={`#${t.id}`} aria-current={activeId === t.id} onClick={() => onTocClick(t.id)}>
                <span className="sn">{t.n}</span>
                <span>{t.q}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {/* ══ PORTADA ══ */}
      <header className="g-cover">
        <div className="g-wrap">
          <Reveal className="g-logo-badge" as="div">
            <Image src="/guia/logo-renttia.webp" alt="Renttia" width={353} height={127} priority />
          </Reveal>
          <Reveal as="div" delay={60}>
            <div className="g-eyebrow">Guía gratuita para propietarios · Edición noviembre 2026</div>
          </Reveal>
          <Reveal as="h1" delay={120}>
            Alquila tu piso <em>sin sustos</em>
          </Reveal>
          <Reveal as="p" delay={180} className="g-lead">
            Las 5 dudas que más nos plantean los propietarios, contadas por Rita, Fermín e Iker. Con lo que dice la ley, en cristiano. Y al final, cómo trabajamos en Renttia, la alternativa al alquiler tradicional.
          </Reveal>
          <Reveal as="div" delay={220}>
            <Image
              className="g-hero-img"
              src="/guia/portada-trio.webp"
              alt="Fermín, Rita e Iker en la puerta del piso"
              width={760}
              height={675}
              sizes="(max-width: 800px) 100vw, 760px"
              priority
            />
          </Reveal>
          <Reveal as="div" delay={260} className="g-cast">
            <span><b>Rita</b> · propietaria con nervios</span>
            <span><b>Fermín</b> · gestor de Renttia</span>
            <span><b>Iker</b> · inquilino</span>
          </Reveal>
        </div>
      </header>

      {/* ══ ÍNDICE ══ */}
      <nav className="g-toc g-wrap" aria-label="Índice">
        <h2>Índice</h2>
        <ol>
          {toc.map(t => (
            <li key={t.id}>
              <a href={`#${t.id}`} onClick={() => onTocClick(t.id)}>
                <span className="n">{t.n}</span>
                <span className="q">{t.q}</span>
                <span className="art">{t.art}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {/* ══ CAPÍTULOS ══ */}
      {chapters.map(ch => (
        <section className="g-chapter" id={ch.id} key={ch.id}>
          <Reveal className="g-wrap" as="div">
            <div className="g-chap-head">
              <div className="g-eyebrow">Capítulo {ch.num}</div>
              <h2>{ch.title}</h2>
            </div>
            <div className="g-ep">
              <Image src={ch.img} alt={ch.imgAlt} width={520} height={462} sizes="(min-width: 640px) 220px, 100vw" />
              <p className="g-scene"><b>En el vídeo:</b> {ch.scene}</p>
            </div>
            <p className="g-answer">{ch.answer}</p>
            <ul className="g-rules">
              {ch.rules.map((r, i) => (
                <li key={i}>
                  <span className={`mark ${r.ok ? 'y' : 'x'}`} aria-hidden="true">{r.ok ? '✓' : '✗'}</span>
                  <span>{r.content}</span>
                </li>
              ))}
            </ul>
            {ch.tip && (
              <div className="g-tip"><b>{ch.tip.label}</b> {ch.tip.text}</div>
            )}
            <p className="g-law">{ch.law}</p>
          </Reveal>
        </section>
      ))}

      {/* ══ CHECKLIST ══ */}
      <section className="g-check g-wrap" id="checklist">
        <Reveal as="h2">Lista antes de firmar un alquiler</Reveal>
        <Reveal as="ul" delay={80}>
          {checklistItems.map((item, i) => (
            <li key={i}>
              <input
                type="checkbox"
                id={`g-check-${i}`}
                checked={checked[i]}
                onChange={() => toggleCheck(i)}
              />
              <label htmlFor={`g-check-${i}`}>
                <span className="g-box" aria-hidden="true"><CheckMark /></span>
                <span className="g-task">{item}</span>
              </label>
            </li>
          ))}
        </Reveal>
      </section>

      {/* ══ CÓMO TRABAJAMOS EN RENTTIA ══ */}
      <section className="g-renttia" id="renttia">
        <Reveal className="g-wrap" as="div">
          <div className="g-eyebrow">Cómo trabajamos</div>
          <h2>La alternativa al <em>alquiler tradicional</em></h2>
          <p>Si has llegado hasta aquí, ya sabes más de alquileres que la mayoría de propietarios. Y también habrás visto que alquilar un piso da trabajo: averías, inquilinos, fianzas, avisos, papeles… En Renttia te quitamos todo eso de encima.</p>

          <ol className="g-steps">
            {pasos.map(p => (
              <li key={p.b}><div><b>{p.b}</b><span>{p.s}</span></div></li>
            ))}
          </ol>

          <div className="g-cmp-wrap">
            <table className="g-cmp">
              <thead>
                <tr><th scope="col"></th><th scope="col">Alquiler tradicional</th><th scope="col" className="r">Con Renttia</th></tr>
              </thead>
              <tbody>
                {comparativa.map(c => (
                  <tr key={c.k}>
                    <td>{c.k}</td>
                    <td>{c.sin}</td>
                    <td className="r">{c.con}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="g-cta">
            <h3>¿Hablamos de tu piso?</h3>
            <p>Trabajamos en Aragón, Navarra y La Rioja. Cuéntanos cómo es tu piso y te decimos qué podemos ofrecerte, sin compromiso.</p>
            <button type="button" className="g-btn" onClick={onCtaClick}>
              Cuéntanos sobre tu piso →
            </button>
          </div>

          <p className="g-small">Las condiciones concretas (renta, duración, puesta a punto) se acuerdan en cada contrato.</p>
        </Reveal>
      </section>

      {/* ══ FOOTER ══ */}
      <footer className="g-footer g-wrap">
        <p>Esta guía es información general y no sustituye al asesoramiento de un profesional sobre tu caso. Está basada en la Ley 29/1994 de Arrendamientos Urbanos, el Código Civil, la Constitución y el Código Penal, revisados en el BOE en noviembre de 2026. La normativa de alquiler ha cambiado en 2026 en algunos puntos; aquí solo recogemos los que no se han visto afectados. Contratos firmados antes de 2019 pueden tener reglas distintas.</p>
        <p>© Renttia · La alternativa al alquiler tradicional · renttia.es</p>
      </footer>

      {/* Modal de valoración (lo abre el CTA vía renttia:open-modal) */}
      <GuiaModal />
    </div>
  )
}
