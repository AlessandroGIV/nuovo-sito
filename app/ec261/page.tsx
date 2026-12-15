import type { Metadata } from 'next'
import Link from 'next/link'
import { ec261Pages } from '@/lib/ec261-data'

import { SITE_URL as BASE_URL } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Diritti dei passeggeri aerei: guide al Reg. CE 261/2004 | Giustizia In Volo',
  description:
    'Ritardo, cancellazione, overbooking, coincidenze: le guide ai tuoi diritti secondo il Regolamento CE 261/2004, caso per caso.',
  alternates: { canonical: `${BASE_URL}/ec261` },
}

export default function Ec261Index() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
      { '@type': 'ListItem', position: 2, name: 'Diritti dei passeggeri', item: `${BASE_URL}/ec261` },
    ],
  }

  return (
    <main className="bg-[#072534] text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="container mx-auto px-4 py-14 text-center">
        <p className="text-white/60 text-sm mb-3 uppercase tracking-widest">Reg. CE 261/2004</p>
        <h1 className="text-[#FFC300] text-3xl md:text-5xl font-extrabold leading-tight max-w-3xl mx-auto">
          Diritti dei passeggeri aerei: le guide
        </h1>
      </section>

      <section className="border-t border-white/10">
        <div className="container mx-auto px-4 py-10">
          <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {ec261Pages.map((p) => (
              <li key={p.slug}>
                <Link href={`/ec261/${p.slug}`} className="text-white/85 hover:text-white hover:underline font-semibold">
                  {p.h1}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container mx-auto px-4 py-14 text-center">
        <Link
          href="/richiesta"
          className="inline-block rounded-full bg-[#FFC300] px-8 py-4 text-[#072534] font-bold text-lg hover:bg-yellow-400 transition-colors"
        >
          Verifica gratis il tuo volo
        </Link>
      </section>
    </main>
  )
}
