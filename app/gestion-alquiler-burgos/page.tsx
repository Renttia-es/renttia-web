import type { Metadata } from 'next'
import LandingPropietario from '@/components/LandingPropietario'

export const metadata: Metadata = {
  title: { absolute: 'Gestión de alquiler en Burgos: cobra cada mes | Renttia' },
  description:
    'Gestión de alquiler en Burgos para pisos de 3 o más habitaciones: cobras cada mes, sin impagos ni llamadas. Pide tu valoración gratuita.',
  alternates: { canonical: '/gestion-alquiler-burgos' },
  openGraph: {
    title: 'Gestión de alquiler en Burgos: cobra cada mes | Renttia',
    url: '/gestion-alquiler-burgos',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Renttia · Gestión de alquiler garantizado' }],
  },
}

export default function BurgosPage() {
  return (
    <LandingPropietario
      ciudad="Burgos"
      slug="burgos"
      h1="Gestión de alquiler en Burgos con renta garantizada"
      heroSubtitulo="Somos tu inquilino en Burgos. Firmamos nosotros, tú cobras el día 1. Sin impagos, sin llamadas."
      dolorTexto="El mismo problema que en cualquier ciudad: un piso que da trabajo en vez de ingresos. En Burgos también hay otra forma de alquilarlo."
      mercadoTexto="Burgos entra en el mapa de Renttia. Si el piso tiene 3 habitaciones y salón, lo vemos contigo y te decimos si encaja."
      rentaMedia=""
      ocupacionMedia=""
      pisosActivos={0}
    />
  )
}
