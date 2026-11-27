import type { Metadata } from 'next'
import LandingPropietario from '@/components/LandingPropietario'

export const metadata: Metadata = {
  title: { absolute: 'Gestión de alquiler en Zaragoza: cobra cada mes | Renttia' },
  description:
    'Gestión de alquiler en Zaragoza: Renttia firma el contrato, te paga cada mes y se ocupa de inquilinos, averías y papeleo. Pide tu valoración gratuita.',
  alternates: { canonical: '/gestion-alquiler-zaragoza' },
  openGraph: {
    title: 'Gestión de alquiler en Zaragoza: cobra cada mes | Renttia',
    description: 'Gestión integral de inmuebles en Zaragoza. Renta garantizada desde el primer mes.',
    url: '/gestion-alquiler-zaragoza',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Renttia · Gestión de alquiler garantizado' }],
  },
}

export default function ZaragozaPage() {
  return (
    <LandingPropietario
      ciudad="Zaragoza"
      slug="zaragoza"
      h1="Gestión de alquiler en Zaragoza con renta garantizada"
      heroSubtitulo="Somos tu inquilino. Firmamos nosotros, tú cobras el día 1. Sin impagos, sin inquiokupación, sin llamadas. El único contrato es con Renttia."
      dolorTexto="El alquiler tradicional en Zaragoza tiene tres riesgos que ningún propietario debería asumir. Nosotros los eliminamos de raíz."
      mercadoTexto="Zaragoza es la 5ª ciudad de España y una de las de mayor demanda de habitaciones compartidas. Zonas como el Actur, Delicias, la Universidad y el Centro tienen ocupación casi permanente. La tasa de ocupación de nuestros pisos supera el 94%. Pocos mercados ofrecen tanta estabilidad."
      comparativaH2="Renttia frente a otras opciones en Zaragoza (programa ALZA)"
      rentaMedia="900€"
      ocupacionMedia="94%"
      pisosActivos={40}
    />
  )
}
