import type { Metadata } from 'next'
import { Cormorant_Garamond, DM_Sans } from 'next/font/google'
import Script from 'next/script'
import './globals.css'
import LayoutWrapper from '@/components/LayoutWrapper'
import { SITE_URL } from '@/lib/site'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-cormorant',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Renttia · Alquiler garantizado sin impagos',
    template: '%s | Renttia',
  },
  description:
    'Renttia gestiona tu piso en Zaragoza, Huesca, Logroño y Burgos. Alquiler de habitaciones premium: cobras el día 1, sin impagos y sin llamadas. Gestión profesional de inmuebles.',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.png', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: '/favicon.png',
  },
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: SITE_URL,
    siteName: 'Renttia',
  },
  twitter: { card: 'summary_large_image' },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'RealEstateAgent',
  name: 'Renttia',
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  description: 'Gestión profesional de inmuebles en Zaragoza, Huesca, Logroño y Burgos. Alquiler garantizado el día 1, sin impagos ni gestión para el propietario.',
  email: 'hola@renttia.es',
  telephone: '+34692876136',
  areaServed: [
    { '@type': 'City', name: 'Zaragoza' },
    { '@type': 'City', name: 'Huesca' },
    { '@type': 'City', name: 'Logroño' },
    { '@type': 'City', name: 'Burgos' },
  ],
  sameAs: ['https://www.facebook.com/renttia'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${cormorant.variable} ${dmSans.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* Marca que hay JS para habilitar los revelados al hacer scroll;
            sin JS el contenido queda visible por defecto. */}
        <script
          dangerouslySetInnerHTML={{ __html: `document.documentElement.classList.add('js')` }}
        />
      </head>
      <body>
        <LayoutWrapper>{children}</LayoutWrapper>

        {/* ── Meta Pixel ───────────────────────────────────────────── */}
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('set', 'autoConfig', false, '1358140515648016');
fbq('init', '1358140515648016');
fbq('track', 'PageView');`}
        </Script>
        <noscript>
          <img height="1" width="1" style={{ display: 'none' }}
            src="https://www.facebook.com/tr?id=1358140515648016&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
      </body>
    </html>
  )
}
