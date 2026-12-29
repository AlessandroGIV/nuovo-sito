# Linee editoriali dei contenuti GIV

Regole per chi scrive o aggiorna contenuti del sito, persone e agenti automatici. Valgono per il blog (`content/posts`) e per le pagine tratta (`lib/seo`).

## 1. Fonti

1. Si cita solo ciò che è registrato in `lib/seo/fonti.ts` oppure nell'archivio giv-giurisprudenza con stato `verificato`.
2. Stati ammessi nelle pagine pubbliche
   - `integrale` — testo completo letto, da EUR-Lex per normativa e Corte di giustizia o da scheda `verificato` dell'archivio
   - `lexroom` — estremi e passaggi verificati sulla ricerca Lexroom
3. Le schede `da-verificare`, quelle con annotazioni del tipo «numero di causa da verificare» o «data da verificare» e le pronunce ricordate a memoria non si pubblicano. Mai.
4. Organo, sezione, data e numero si copiano dalla scheda o dall'intestazione della pronuncia. Non si ricostruiscono.
5. Se un tema non ha copertura, il testo si ferma alla norma e la lacuna si segnala nella PR come richiesta di ricerca Lexroom.
6. Le sentenze della Corte di giustizia si possono leggere per intero su EUR-Lex. Dopo la lettura si registrano in `lib/seo/fonti.ts` con stato `integrale`, URL e data.

## 2. Affermazioni

- Niente numeri sull'attività di GIV (pratiche gestite, percentuali di successo, anni di esperienza) e niente casi di clienti, veri o di fantasia, salvo dati forniti da Alessandro per quell'articolo.
- Niente promesse di risultato. Si scrive «puoi avere diritto» quando il diritto dipende da condizioni, «hai diritto» solo quando la norma lo attribuisce senza condizioni.
- Importi e soglie si scrivono con l'articolo del regolamento che li prevede.
- Sui termini per agire si riporta il quadro di `lib/seo/disservizi.ts` (sezione «Entro quando agire»). Non si scrive «3 anni».
- Dove la giurisprudenza è divisa lo si dice.
- Nessun giudizio sui vettori che non sia sorretto da una fonte.
- GIV non è uno studio legale. Non si scrive mai «studio legale», «Studio Legale GIV» né il nome dello studio o dei professionisti che seguono le pratiche.
- Gli articoli sono anonimi, senza firma né autore.

## 3. Articoli del blog

- Un file `.mdx` in `content/posts`, nome del file uguale allo `slug`.
- Frontmatter con `title`, `description` (fino a 160 caratteri), `date` tra virgolette in formato AAAA-MM-GG, `slug`, `category` (guide, scioperi, compagnie, legale, casi, news), `keywords`, `excerpt`.
- Nessun titolo H1 nel corpo, lo genera la pagina. Sezioni con `##`.
- Chiusura con `## Domande frequenti` e poi `## Fonti`, con gli estremi completi di ogni norma e pronuncia citata. La sezione Fonti è obbligatoria e il controllo automatico la pretende.
- Almeno due link interni verso pagine esistenti (`/voli/...`, `/compagnie-aeree/...`, `/ec261/...`, altri articoli) e un invito finale verso `/richiesta`.
- Lunghezza tra 900 e 1.800 parole. Meglio un articolo corto e fondato che uno lungo e generico.
- Prima di aprire la PR si esegue `npm run check`.

### Copertina

- Ogni articolo ha una copertina generata con IA, gratis, con gli spazi FLUX di Hugging Face.
- Nel frontmatter si scrivono `coverPrompt` (la scena in inglese, lo stile lo aggiunge lo script) e `coverAlt` (descrizione breve in italiano di ciò che si vede).
- Alla PR la GitHub Action `copertine` esegue `scripts/genera-copertina.py`, salva l'immagine in `public/blog/<slug>.webp` (1280×720, sotto i 400 KB) e aggiunge `cover` al frontmatter con un commit sul branch. Serve il secret `HF_TOKEN` del repository.
- Per rigenerarla con un'altra inquadratura si cambia `coverPrompt` e si cancella il file, oppure si esegue in locale `python3 scripts/genera-copertina.py <slug> <seed>`.
- Soggetto legato al tema (gate, terminal, pista, bagagli, aereo generico). Vietati loghi, livree o nomi di compagnie reali, marchi, testo nell'immagine, volti riconoscibili e scene che facciano pensare a un caso reale.
- Chi scrive guarda l'immagine prima di proporla. Se ha scritte, anche finte, loghi o difetti evidenti la si rigenera. Le fiancate degli aerei in primo piano tendono a riempirsi di scritte inventate, meglio aerei lontani, in controluce o visti di fronte.
- Se la generazione non riesce l'articolo non si blocca. Si pubblica senza copertina e lo si dice ad Alessandro.

## 4. Pagine tratta

- Le tratte stanno in `lib/seo/tratte.ts`. Si aggiunge una tratta solo dopo averla riscontrata su una fonte pubblica datata. La fonte di riferimento è la pagina della rotta su flightera.net (voli settimanali e vettori), in mancanza l'operativo del vettore o il sito dell'aeroporto. Niente tratte a memoria. Un collegamento stagionale si tiene solo se operato nell'ultima stagione e va registrato in `STAGIONALI`.
- Il testo giuridico sta in `lib/seo/disservizi.ts`. Ogni paragrafo porta le sue fonti.
- Le tratte a meno di 40 km dalla soglia dei 1.500 km non si pubblicano, perché l'importo non sarebbe certo. La build le rifiuta.
- Quando si ricontrolla il lotto si aggiorna `VERIFICA_TRATTE.data`.

## 5. Pubblicazione

- Ogni modifica arriva con una pull request, mai con push diretto su `main`.
- Una PR per argomento. La descrizione elenca le fonti usate, le lacune trovate e i punti sui quali serve una decisione di Alessandro.
