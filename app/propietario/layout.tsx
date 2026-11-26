import type { Metadata } from 'next'

// Landing de Meta Ads (#formulario). No se indexa ni entra en el sitemap, pero
// NO se redirige mientras la usen los anuncios. Sin canonical a propósito.
export const metadata: Metadata = {
  robots: { index: false, follow: true },
}

export default function PropietarioLayout({ children }: { children: React.ReactNode }) {
  return children
}
