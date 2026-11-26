import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'
import { articulos } from '@/lib/blog-articulos'

// Convierte la fecha en español de cada artículo (ej. "12 jul 2026") a Date.
const MESES: Record<string, number> = {
  ene: 0, feb: 1, mar: 2, abr: 3, may: 4, jun: 5,
  jul: 6, ago: 7, sep: 8, oct: 9, nov: 10, dic: 11,
}

function parseFecha(fecha: string): Date {
  const [dia, mes, anio] = fecha.trim().split(/\s+/)
  const m = MESES[(mes ?? '').toLowerCase().slice(0, 3)]
  const d = parseInt(dia, 10)
  const y = parseInt(anio, 10)
  if (Number.isNaN(d) || m === undefined || Number.isNaN(y)) return new Date()
  return new Date(Date.UTC(y, m, d))
}

const CIUDADES = [
  'gestion-alquiler-zaragoza',
  'gestion-alquiler-huesca',
  'gestion-alquiler-logrono',
  'gestion-alquiler-burgos',
]

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    // ── Portada ───────────────────────────────────────────────────
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1.0,
    },

    // ── Landings de ciudad (transaccional) ────────────────────────
    ...CIUDADES.map((slug) => ({
      url: `${SITE_URL}/${slug}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    })),

    // ── Blog ──────────────────────────────────────────────────────
    {
      url: `${SITE_URL}/blog`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.7,
    },

    // ── Todos los posts publicados, con su fecha real ─────────────
    ...articulos.map((art) => ({
      url: `${SITE_URL}/blog/${art.slug}`,
      lastModified: parseFecha(art.fecha),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ]
}
