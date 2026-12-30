# SEO Roast Roadmap: giustiziainvolo.it (2026-11-28)

Verdetto: il sito pubblicava 813 pagine. Dalla home se ne raggiungevano 522, e 264 di quelle indicizzate erano la stessa pagina con il nome della compagnia cambiato.

Dati di partenza (Search Console, 3 mesi al 28/11): 70 clic, 3.040 impressioni, posizione media 14,3. Quasi tutto arriva dal 22/11, subito dopo la SEO programmatica (16-17/11) e la fase 1 (23/11). Il picco è troppo recente per capire cosa regge: le prossime decisioni si prendono sui dati di fine dicembre.

Robots, sitemap, 404, canonical, accesso dei crawler AI e prezzi leggibili su `/compenso` sono a posto. Il problema non è la scansione ma l'architettura: link interni e contenuto duplicato.

| # | Livello | Problema | Impatto sui ricavi | Correzione | Responsabile | Stato |
|---|---|---|---|---|---|---|
| 1 | FATAL | 291 pagine su 813 della sitemap non avevano nessun link interno (crawl dalla home del 28/11). Tra queste 38 delle 44 pagine compagnia, 6 aeroporti, 8 guide `/ec261` e tutte le 11 landing `/rimborso-*`. `/compagnie-aeree`, `/aeroporti` e `/ec261` davano 404. | Google scopre queste pagine solo dalla sitemap, attribuisce loro poco valore e non le posiziona sulle query delle compagnie | Create le pagine indice `/compagnie-aeree`, `/aeroporti` e `/ec261`. Nuova colonna «Rimborsi» nel footer con i 4 hub. Orfane da 291 a 11, profondità massima da 4 a 2 clic. | agente | nella PR |
| 2 | REVENUE | 264 sottopagine `/compagnie-aeree/{x}/...` identiche al 96-100% tra compagnie | Export GSC: 768 impressioni in 3 mesi, spesso in posizione 6-8 (Qatar bagagli: 106 impressioni, pos. 7,9, 0 clic). Le pagine funzionano, i titoli no. | Restano indicizzate. Nuovi titoli per «bagagli» (con «PIR», da query «iberia pir») e «tracking-volo». A fine dicembre: confrontare il CTR. | agente | titoli nella PR, CTR da verificare |
| 3 | REVENUE | Testi delle sottopagine contrari a `content/LINEE-EDITORIALI.md`: FAQ sul codeshare sbagliata per i vettori extra-UE, «probabilità di successo molto più alta», «oltre 30 giorni», giudizi sui vettori senza fonte, «hai diritto» incondizionato. | Contenuto YMYL inesatto: rischio di reclami e di perdere fiducia, sia da Google sia dai clienti | Riscritte le 7 frasi con i rimandi agli articoli (art. 3 par. 1, art. 5 par. 3, considerando 14, art. 7) | agente → **revisione legale di Alessandro** | nella PR |
| 4 | REVENUE | Le 11 landing `/rimborso-*` hanno 0 impressioni in 3 mesi (export GSC), nessun link interno e competono con `/compagnie-aeree/{x}` | Nessun traffico da perdere, segnali divisi | `noindex, follow` e fuori sitemap. Restano online per eventuali campagne Google Ads. | agente | nella PR |
| 5 | REVENUE | La pagina Aeroflot (e le sue 6 sottopagine) prometteva «fino a €600», ma Aeroflot non vola nell'UE dal 2022. | Pagina fuorviante su un servizio legale | Avviso in cima a tutte le pagine Aeroflot (campo `avviso` in `lib/airlines-data.ts`) | agente | nella PR |
| 6 | COMPOUNDING | La home non ha dati strutturati (0 blocchi JSON-LD). | Google e le AI non collegano il marchio a un'entità «servizio legale» | Aggiungere `Organization`/`LegalService` con nome, logo, email e area servita in `app/layout.tsx` | agente | prossimo |
| 7 | COMPOUNDING | Le 432 pagine `/voli` sono simili al 95% tra loro, pur con 1.500 parole e dati della tratta. | Oggi reggono. Se Search Console mostra molte pagine «Scansionata, ma attualmente non indicizzata», il template va differenziato. | Controllare il report Pagine in Search Console tra 4 settimane | Alessandro | da monitorare |
| 8 | COMPOUNDING | Le 44 pagine compagnia hanno circa 300-420 parole, con poco contenuto specifico della compagnia. | Pagine deboli sulle query «rimborso volo {compagnia}» | Arricchire con dati verificati: sede reclami, ADR/ENAC competente, tratte da `lib/seo/tratte.ts` | agente | prossimo |
| 9 | COMPOUNDING | L'apex `giustiziainvolo.it` reindirizza con 307 (temporaneo) invece di 308. | Piccola perdita di segnali dai link verso l'apex | Vercel → Domains → apex → Redirect «Permanent (308)» | Alessandro | fatto 28/11 (verificato: 308) |
| 10 | COMPOUNDING | Profilo backlink e visibilità nelle risposte AI non misurati. | Impossibile sapere quanti link servono per competere | Servono i dati di Search Console (o Ahrefs/DataForSEO) | Alessandro | da avviare |

## Dati Search Console (3 mesi al 28/11)

| Sezione | Pagine con impressioni | Clic | Impressioni |
|---|---|---|---|
| `/voli` | 349 | 50 | 1.809 |
| `/ec261` | 6 | 1 | 424 |
| sottopagine compagnia | 61 | 4 | 768 |
| `/aeroporti` | 21 | 1 | 129 |
| pagine compagnia | 11 | 0 | 92 |
| home | 2 | 8 | 75 |
| `/rimborso-*` | 0 | 0 | 0 |

Le pagine tratta sono il motore del sito. Prossimo lavoro di contenuto: `/ec261/ritardo-aereo` (172 impressioni, pos. 23) e `/ec261/volo-cancellato` (54, pos. 18). Hanno impressioni ma sono in seconda/terza pagina.

## Da verificare (fonti)
- Massimale bagagli della Convenzione di Montreal (art. 22): il sito diceva «circa 1.400 DSP (€1.600)», cifra che non risulta. L'ho tolta. Dopo la verifica su EUR-Lex va registrata in `lib/seo/fonti.ts` con l'importo in vigore e la data di revisione, e poi rimessa nel testo.

## Fluff (ignorare finché le righe sopra non sono chiuse)
- `llms.txt` assente (opzionale)
- Alt text e lunghezza delle meta non controllati

## Conversione (obiettivo unico: moduli /richiesta inviati)

- **Fatto:** i pulsanti delle pagine tratta, aeroporto e compagnia aprono `/richiesta` con aeroporti e compagnia già compilati.
- **Fatto:** eventi GA4 `lead_form_step` (passo raggiunto) e `generate_lead` (modulo inviato), senza dati personali.
- **Da fare (Alessandro, 2 minuti):** in Analytics → Amministrazione → Eventi segnare `generate_lead` come **evento chiave**. Da quel momento Rapporti → Coinvolgimento → Pagine di destinazione mostra i lead per pagina.
- **A fine dicembre:** confrontare i lead per sezione (`/voli`, sottopagine, `/ec261`) e spostare l'impegno SEO sulla sezione che converte, non su quella con più impressioni.
