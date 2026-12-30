import type { Metadata } from 'next'
import Link from 'next/link'
import { airports } from '@/lib/airports-data'

import { SITE_URL as BASE_URL } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Volo in ritardo o cancellato per aeroporto | Giustizia In Volo',
  description:
    'Scegli l’aeroporto di partenza e scopri quando un ritardo o una cancellazione ti dà diritto alla compensazione del Reg. CE 261/2004.',
  alternates: { canonical: `${BASE_URL}/aeroporti` },
}

export default function AeroportiIndex() {
  const perPaese = new Map<string, typeof airports>()
  for (const a of airports) {
    const lista = perPaese.get(a.paese) ?? []
    lista.push(a)
    perPaese.set(a.paese, lista)
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
      { '@type': 'ListItem', position: 2, name: 'Aeroporti', item: `${BASE_URL}/aeroporti` },
    ],
  }

  return (
    <main className="bg-[#072534] text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="container mx-auto px-4 py-14 text-center">
        <p className="text-white/60 text-sm mb-3 uppercase tracking-widest">Reg. CE 261/2004 · {airports.length} aeroporti</p>
        <h1 className="text-[#FFC300] text-3xl md:text-5xl font-extrabold leading-tight max-w-3xl mx-auto">
          Volo in ritardo o cancellato: scegli l&apos;aeroporto
        </h1>
        <p className="mt-5 text-white/85 max-w-2xl mx-auto text-lg">
          Il regolamento europeo si applica a tutti i voli in partenza da un aeroporto dell&apos;Unione, con qualunque
          compagnia. Scegli l&apos;aeroporto da cui sei partito.
        </p>
      </section>

      {[...perPaese.entries()].map(([paese, lista]) => (
        <section key={paese} className="border-t border-white/10">
          <div className="container mx-auto px-4 py-10">
            <h2 className="text-2xl font-extrabold text-[#FFC300] mb-6">{paese}</h2>
            <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
              {lista.map((a) => (
                <li key={a.slug}>
                  <Link href={`/aeroporti/${a.slug}`} className="text-white/85 hover:text-white hover:underline">
                    Volo in ritardo da {a.citta} ({a.code})
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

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
