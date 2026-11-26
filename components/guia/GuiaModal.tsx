'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import { prepareEventId, guardarConversion } from '@/lib/metaPixel'

/**
 * Modal de valoración de la guía. Escucha el evento global `renttia:open-modal`
 * (el mismo que usa el CTA de la web) y envía al endpoint /api/contacto.
 * Es autocontenido porque la guía se renderiza sin el Header global, que es
 * donde vive el modal del resto del sitio.
 */
export default function GuiaModal() {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)

  const [nombre, setNombre] = useState('')
  const [telefono, setTelefono] = useState('')
  const [ciudad, setCiudad] = useState('')
  const [habitaciones, setHabitaciones] = useState('')

  const firstFieldRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const onOpen = () => setOpen(true)
    window.addEventListener('renttia:open-modal', onOpen)
    return () => window.removeEventListener('renttia:open-modal', onOpen)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close() }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const t = setTimeout(() => firstFieldRef.current?.focus(), 60)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
      clearTimeout(t)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  function close() {
    setOpen(false)
    setSent(false)
  }

  function leerUtm(): Record<string, string> {
    if (typeof window === 'undefined') return {}
    const sp = new URLSearchParams(window.location.search)
    const utm: Record<string, string> = {}
    sp.forEach((v, k) => {
      if (k.startsWith('utm_') || k === 'fbclid' || k === 'gclid') utm[k] = v
    })
    return utm
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setSending(true)
    try {
      const eventId = prepareEventId()
      const res = await fetch('/api/contacto', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre, telefono, ciudad, habitaciones, fuente: 'guia', eventId, ...leerUtm() }),
      })
      if (res.ok) {
        guardarConversion(eventId, { telefono, nombre, ciudad })
        router.push('/gracias')
      }
    } finally {
      setSending(false)
    }
  }

  if (!open) return null

  return (
    <div className="g-modal-overlay" role="dialog" aria-modal="true" aria-labelledby="g-modal-title">
      <div className="g-modal-backdrop" onClick={close} />
      <div className="g-modal">
        <button type="button" className="g-modal-close" onClick={close} aria-label="Cerrar">
          <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {sent ? (
          <div className="g-modal-ok">
            <span className="ico">
              <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </span>
            <h3 id="g-modal-title">¡Recibido!</h3>
            <p>Te llamamos en menos de 24 horas. Sin compromiso.</p>
          </div>
        ) : (
          <>
            <h3 id="g-modal-title">¿Hablamos de tu piso?</h3>
            <p className="g-modal-sub">Déjanos tus datos y te llamamos en menos de 24 horas. Sin compromiso.</p>

            <form onSubmit={handleSubmit}>
              <div className="g-field">
                <label htmlFor="g-nombre">Nombre</label>
                <input id="g-nombre" ref={firstFieldRef} type="text" required value={nombre}
                  onChange={e => setNombre(e.target.value)} placeholder="Tu nombre" autoComplete="name" />
              </div>
              <div className="g-field">
                <label htmlFor="g-tel">Teléfono</label>
                <input id="g-tel" type="tel" required value={telefono}
                  onChange={e => setTelefono(e.target.value)} placeholder="600 000 000" autoComplete="tel" />
              </div>
              <div className="g-field">
                <label htmlFor="g-ciudad">Ciudad del piso</label>
                <select id="g-ciudad" required value={ciudad} onChange={e => setCiudad(e.target.value)}>
                  <option value="">Selecciona ciudad...</option>
                  <option value="zaragoza">Zaragoza</option>
                  <option value="huesca">Huesca</option>
                  <option value="logrono">Logroño</option>
                  <option value="burgos">Burgos</option>
                  <option value="otra">Otra</option>
                </select>
              </div>
              <div className="g-field">
                <label htmlFor="g-hab">Habitaciones, sin el salón</label>
                <select id="g-hab" required value={habitaciones} onChange={e => setHabitaciones(e.target.value)}>
                  <option value="">Selecciona...</option>
                  <option value="3">3 habitaciones</option>
                  <option value="4">4 habitaciones</option>
                  <option value="5">5 habitaciones</option>
                  <option value="6+">6 o más</option>
                </select>
                <span className="g-hint">El mínimo es 3 habitaciones, más el salón.</span>
              </div>

              <button type="submit" className="g-modal-submit" disabled={sending}>
                {sending ? 'Enviando…' : 'Solicitar valoración gratuita →'}
              </button>
              <p className="g-modal-legal">🔒 Datos protegidos por RGPD · Sin compromiso</p>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
