import type { Metadata } from 'next'
import LandingPropietario from '@/components/LandingPropietario'

export const metadata: Metadata = {
  title: { absolute: 'Gestión de alquiler en Huesca: cobra cada mes | Renttia' },
  description:
    'Gestión de alquiler en Huesca: renta garantizada cada mes, sin impagos ni llamadas. Ponemos tu piso a punto a nuestro cargo. Pide tu valoración gratuita.',
  alternates: { canonical: '/gestion-alquiler-huesca' },
  openGraph: {
    title: 'Gestión de alquiler en Huesca: cobra cada mes | Renttia',
    url: '/gestion-alquiler-huesca',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Renttia · Gestión de alquiler garantizado' }],
  },
}

export default function HuescaPage() {
  return (
    <LandingPropietario
      ciudad="Huesca"
      slug="huesca"
      h1="Gestión de alquiler en Huesca con renta garantizada"
      heroSubtitulo="Somos tu inquilino en Huesca. Nosotros firmamos el contrato, tú cobras desde el primer mes. Sin riesgos, sin gestión."
      dolorTexto="La mayoría de propietarios en Huesca asumen estos riesgos solos sin saberlo. Hay una alternativa."
      mercadoTexto="Huesca tiene una demanda universitaria estable, trabajadores del sector sanitario y turistas de la zona pirenaica. La oferta de pisos bien gestionados es casi inexistente. Somos los primeros. Nuestros propietarios entran ahora en las mejores condiciones."
      rentaMedia="580€"
      ocupacionMedia="89%"
      pisosActivos={8}
    />
  )
}
