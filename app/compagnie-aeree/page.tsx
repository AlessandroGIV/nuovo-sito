import type { Metadata } from 'next'
import Link from 'next/link'
import { airlines } from '@/lib/airlines-data'

import { SITE_URL as BASE_URL } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Rimborso volo per compagnia aerea | Giustizia In Volo',
  description:
    'Ritardo, cancellazione o overbooking: scegli la compagnia aerea e scopri quanto ti può spettare in base al Reg. CE 261/2004.',
  alternates: { canonical: `${BASE_URL}/compagnie-aeree` },
}

export default function CompagnieAereeIndex() {
  const gruppi = [
    { titolo: 'Compagnie low-cost', lista: airlines.filter((a) => a.tipo === 'low-cost') },
    { titolo: 'Compagnie tradizionali', lista: airlines.filter((a) => a.tipo === 'tradizionale') },
  ]

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
      { '@type': 'ListItem', position: 2, name: 'Compagnie aeree', item: `${BASE_URL}/compagnie-aeree` },
    ],
  }

  return (
    <main className="bg-[#072534] text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="container mx-auto px-4 py-14 text-center">
        <p className="text-white/60 text-sm mb-3 uppercase tracking-widest">Reg. CE 261/2004 · {airlines.length} compagnie</p>
        <h1 className="text-[#FFC300] text-3xl md:text-5xl font-extrabold leading-tight max-w-3xl mx-auto">
          Rimborso volo per compagnia aerea
        </h1>
        <p className="mt-5 text-white/85 max-w-2xl mx-auto text-lg">
          Scegli la compagnia con cui hai volato. Per ognuna trovi quando si applica il regolamento europeo, quanto può
          spettarti e come presentare la richiesta.
        </p>
      </section>

      {gruppi.map((g) => (
        <section key={g.titolo} className="border-t border-white/10">
          <div className="container mx-auto px-4 py-10">
            <h2 className="text-2xl font-extrabold text-[#FFC300] mb-6">{g.titolo}</h2>
            <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
              {g.lista.map((a) => (
                <li key={a.slug}>
                  <Link href={`/compagnie-aeree/${a.slug}`} className="text-white/85 hover:text-white hover:underline">
                    Rimborso volo {a.name}
                  </Link>
                  <span className="text-white/45"> · {a.iata} · {a.paese}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <section className="container mx-auto px-4 py-14 text-center">
        <p className="text-white/85 text-lg mb-6">
          Cerchi una tratta precisa? <Link href="/voli" className="underline">Vedi ritardi e cancellazioni per tratta</Link>.
        </p>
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
