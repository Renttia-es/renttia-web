import Link from 'next/link'
import { SITE_URL } from '@/lib/site'

export interface Crumb {
  name: string
  href: string
}

// Migas de pan visibles + JSON-LD BreadcrumbList.
// tone='dark' para heroes azules (texto claro); 'light' para fondos claros.
export default function Breadcrumbs({ items, tone = 'dark' }: { items: Crumb[]; tone?: 'dark' | 'light' }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: `${SITE_URL}${it.href}`,
    })),
  }

  const base = tone === 'dark' ? 'text-white/55' : 'text-navy/50'
  const link = tone === 'dark' ? 'hover:text-white' : 'hover:text-cta'
  const current = tone === 'dark' ? 'text-white/80' : 'text-navy/70'

  return (
    <nav aria-label="Migas de pan" className={`font-sans text-xs ${base}`}>
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((it, i) => {
          const isLast = i === items.length - 1
          return (
            <li key={it.href} className="flex items-center gap-1.5">
              {isLast ? (
                <span aria-current="page" className={current}>{it.name}</span>
              ) : (
                <Link href={it.href} className={`${link} transition-colors`}>{it.name}</Link>
              )}
              {!isLast && <span aria-hidden="true">/</span>}
            </li>
          )
        })}
      </ol>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </nav>
  )
}
