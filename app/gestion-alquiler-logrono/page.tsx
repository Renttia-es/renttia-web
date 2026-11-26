import type { Metadata } from 'next'
import LandingPropietario from '@/components/LandingPropietario'

export const metadata: Metadata = {
  title: { absolute: 'Gestión de alquiler en Logroño: cobra cada mes | Renttia' },
  description:
    'Gestión de alquiler en Logroño: Renttia alquila tu piso, te paga cada mes y se encarga de inquilinos y mantenimiento. Pide tu valoración gratuita.',
  alternates: { canonical: '/gestion-alquiler-logrono' },
  openGraph: {
    title: 'Gestión de alquiler en Logroño: cobra cada mes | Renttia',
    url: '/gestion-alquiler-logrono',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Renttia · Gestión de alquiler garantizado' }],
  },
}

export default function LogronoPage() {
  return (
    <LandingPropietario
      ciudad="Logroño"
      slug="logrono"
      h1="Gestión de alquiler en Logroño con renta garantizada"
      heroSubtitulo="Somos tu inquilino en Logroño. Firmamos nosotros, tú cobras el día 1. Sin impagos, sin inquiokupación, sin llamadas."
      dolorTexto="Tres riesgos reales que cualquier propietario de Logroño conoce demasiado bien. Y que nosotros eliminamos de raíz."
      mercadoTexto="Logroño crece en demanda de alquiler compartido. La Universidad de La Rioja y la llegada de trabajadores del sector servicios generan una demanda constante. La oferta de pisos bien gestionados es escasa. Nuestros pisos en Logroño tienen una ocupación del 91%."
      rentaMedia="700€"
      ocupacionMedia="91%"
      pisosActivos={18}
    />
  )
}
