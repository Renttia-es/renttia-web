import type { Metadata } from 'next'
import { SITE_URL } from '@/lib/site'
import { lora, montserrat, baloo2 } from './fonts'
import GuiaEbook from '@/components/guia/GuiaEbook'
import './guia.css'

const DESCRIPCION =
  'Guía gratuita para propietarios: reparaciones, fianza, visitas, recuperar el piso y subarriendo, explicado sin jerga. Por Renttia, la alternativa al alquiler tradicional.'

export const metadata: Metadata = {
  title: { absolute: 'Guía del Propietario | Renttia' },
  description: DESCRIPCION,
  // No indexar: es una landing para publicidad de Instagram.
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false },
  },
  alternates: { canonical: '/guia' },
  openGraph: {
    type: 'article',
    title: 'Guía del Propietario | Renttia',
    description: DESCRIPCION,
    url: '/guia',
    siteName: 'Renttia',
    locale: 'es_ES',
    images: [
      {
        url: '/guia/og.png',
        width: 1200,
        height: 630,
        alt: 'Guía del Propietario de Renttia: alquila tu piso sin sustos',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Guía del Propietario | Renttia',
    description: DESCRIPCION,
    images: ['/guia/og.png'],
  },
}

const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Alquila tu piso sin sustos — Guía del Propietario',
  description: DESCRIPCION,
  inLanguage: 'es-ES',
  image: `${SITE_URL}/guia/og.png`,
  author: { '@type': 'Organization', name: 'Renttia', url: SITE_URL },
  publisher: {
    '@type': 'Organization',
    name: 'Renttia',
    logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo.png` },
  },
  datePublished: '2026-11-01',
  dateModified: '2026-11-25',
  mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_URL}/guia` },
}

export default function GuiaPage() {
  return (
    <div className={`${lora.variable} ${montserrat.variable} ${baloo2.variable}`}>
      {/* Habilita los revelados solo si hay JS; sin JS el contenido es visible. */}
      <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('guia-js')" }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <GuiaEbook />
    </div>
  )
}
