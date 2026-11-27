import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },
  async headers() {
    return [
      {
        // Imágenes estáticas de /public: caché larga e inmutable (Bloque 7).
        // (Los assets de /_next/static ya reciben immutable de Next por defecto.)
        source: '/:all*(svg|jpg|jpeg|png|webp|avif|gif|ico)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
    ]
  },
  async redirects() {
    return [
      // ── Rutas SEO ciudades ──────────────────────────────────────────────
      { source: '/zaragoza', destination: '/gestion-alquiler-zaragoza', permanent: true },
      { source: '/huesca',   destination: '/gestion-alquiler-huesca',   permanent: true },
      // ── Rutas antiguas de landings → definitivas ────────────────────────
      { source: '/piso-vacio',      destination: '/calculadora-gastos',  permanent: true },
      { source: '/normativa-2024',  destination: '/normativa-vivienda',  permanent: true },
      { source: '/logrono', destination: '/gestion-alquiler-logrono', permanent: true },
      // Burgos retirado: las direcciones antiguas vuelven a la home.
      { source: '/burgos', destination: '/', permanent: true },
      { source: '/gestion-alquiler-burgos', destination: '/', permanent: true },
      // ── Habitaciones retiradas (aún no operamos habitaciones) → home ──────
      { source: '/habitaciones',        destination: '/', permanent: true },
      { source: '/habitaciones/:path*', destination: '/', permanent: true },
      // ── Posts antiguos del blog (slugs retirados) → destino definitivo (301) ──
      { source: '/blog/impagos-alquiler-como-evitarlos',                  destination: '/blog/impagos-alquiler-coste-real-propietario',                  permanent: true },
      { source: '/blog/contrato-arrendamiento-uso-distinto-vivienda',     destination: '/blog/contrato-arrendamiento-uso-distinto-vivienda-propietarios', permanent: true },
      { source: '/blog/alquiler-habitaciones-zaragoza-guia-propietarios', destination: '/gestion-alquiler-zaragoza', permanent: true },
      { source: '/blog/mercado-alquiler-zaragoza-2026',                   destination: '/gestion-alquiler-zaragoza', permanent: true },
      // ── Redirecciones TEMPORALES (307) hasta que existan sus destinos definitivos (prompt 2) ──
      // cambiar a 301 hacia /blog/alquilar-piso-por-habitaciones-legal y /empresas-alquiler-pisos al publicarlas
      { source: '/blog/rentabilidad-piso-compartido-vs-alquiler-tradicional', destination: '/blog/rent-to-rent-que-es-beneficios-propietario', permanent: false },
      { source: '/blog/como-poner-piso-punto-habitaciones-premium',           destination: '/',                                                permanent: false },
    ]
  },
}

export default nextConfig
