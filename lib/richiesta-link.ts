/**
 * Link al modulo /richiesta con i dati già noti dalla pagina di provenienza
 * (aeroporti nel formato del campo aeroporto, «Città - (IATA)», e nome della compagnia).
 * Il visitatore non deve riscrivere ciò che ha appena letto: meno campi, più richieste inviate.
 */
export function richiestaHref(opts: { from?: string; to?: string; airline?: string } = {}): string {
  const p = new URLSearchParams()
  if (opts.from) p.set('from', opts.from)
  if (opts.to) p.set('to', opts.to)
  if (opts.airline) p.set('airline', opts.airline)
  const q = p.toString()
  return q ? `/richiesta?${q}` : '/richiesta'
}

export function campoAeroporto(nome: string, iata: string): string {
  return `${nome} - (${iata.toUpperCase()})`
}
