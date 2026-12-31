/**
 * Registro delle fonti citabili nelle pagine pubbliche.
 *
 * Regola editoriale: una pagina pubblica cita solo fonti presenti qui.
 * Stati ammessi
 *  - `integrale`  testo completo letto (EUR-Lex per normativa e Corte di giustizia, oppure scheda
 *                 `verificato` dell'archivio giv-giurisprudenza)
 *  - `lexroom`    estremi e passaggi verificati sulla ricerca Lexroom, testo completo non letto
 *
 * Le schede `da-verificare` dell'archivio e le pronunce ricordate a memoria NON entrano in questo file.
 * Gli estremi si copiano dalla scheda o dall'intestazione della pronuncia, mai a memoria.
 */
export type StatoFonte = 'integrale' | 'lexroom'
export type TipoFonte = 'normativa' | 'cgue' | 'cassazione' | 'merito'

export interface Fonte {
  id: string
  tipo: TipoFonte
  /** Estremi come vanno mostrati al lettore */
  estremi: string
  stato: StatoFonte
  /** Testo ufficiale liberamente consultabile, quando esiste */
  url?: string
  /** Data dell'ultima verifica (AAAA-MM-GG) */
  verificataIl: string
}

export const fonti = {
  reg261: {
    id: 'reg261',
    tipo: 'normativa',
    estremi: 'Regolamento (CE) n. 261/2004 del Parlamento europeo e del Consiglio, 11 febbraio 2004',
    stato: 'integrale',
    url: 'https://eur-lex.europa.eu/legal-content/IT/TXT/?uri=CELEX:32004R0261',
    verificataIl: '2026-11-16',
  },
  sturgeon: {
    id: 'sturgeon',
    tipo: 'cgue',
    estremi: 'Corte di giustizia UE, Quarta Sezione, 19 novembre 2009, cause riunite C-402/07 e C-432/07, Sturgeon e a.',
    stato: 'integrale',
    url: 'https://eur-lex.europa.eu/legal-content/IT/TXT/?uri=CELEX:62007CJ0402',
    verificataIl: '2026-11-16',
  },
  nelson: {
    id: 'nelson',
    tipo: 'cgue',
    estremi: 'Corte di giustizia UE, Grande Sezione, 23 ottobre 2012, cause riunite C-581/10 e C-629/10, Nelson e a.',
    stato: 'integrale',
    url: 'https://eur-lex.europa.eu/legal-content/IT/TXT/?uri=CELEX:62010CJ0581',
    verificataIl: '2026-11-16',
  },
  tap: {
    id: 'tap',
    tipo: 'cgue',
    estremi: 'Corte di giustizia UE, Quarta Sezione, 11 giugno 2020, causa C-74/19, Transportes Aéreos Portugueses',
    stato: 'lexroom',
    verificataIl: '2026-11-08',
  },
  airhelpSas: {
    id: 'airhelpSas',
    tipo: 'cgue',
    estremi: 'Corte di giustizia UE, Grande Sezione, 23 marzo 2021, causa C-28/20, Airhelp contro SAS',
    stato: 'lexroom',
    verificataIl: '2026-11-08',
  },
  cass20489: {
    id: 'cass20489',
    tipo: 'cassazione',
    estremi: 'Corte di cassazione, sez. III, ordinanza 17 giugno 2026 n. 20489',
    stato: 'lexroom',
    verificataIl: '2026-11-08',
  },
  cass9002: {
    id: 'cass9002',
    tipo: 'cassazione',
    estremi: 'Corte di cassazione, sez. III, ordinanza 9 aprile 2026 n. 9002',
    stato: 'lexroom',
    verificataIl: '2026-11-08',
  },
  cass4427: {
    id: 'cass4427',
    tipo: 'cassazione',
    estremi: 'Corte di cassazione, sez. III, ordinanza 20 febbraio 2024 n. 4427',
    stato: 'lexroom',
    verificataIl: '2026-11-08',
  },
  tribBergamo52: {
    id: 'tribBergamo52',
    tipo: 'merito',
    estremi: 'Tribunale di Bergamo, 14 gennaio 2025 n. 52',
    stato: 'integrale',
    verificataIl: '2026-11-06',
  },
  tribPalermo4910: {
    id: 'tribPalermo4910',
    tipo: 'merito',
    estremi: 'Tribunale di Palermo, sez. V, 2 dicembre 2025 n. 4910',
    stato: 'lexroom',
    verificataIl: '2026-11-08',
  },
  tribRoma15400: {
    id: 'tribRoma15400',
    tipo: 'merito',
    estremi: 'Tribunale di Roma, 11 ottobre 2024 n. 15400',
    stato: 'lexroom',
    verificataIl: '2026-11-08',
  },
  tribMilano3034: {
    id: 'tribMilano3034',
    tipo: 'merito',
    estremi: 'Tribunale di Milano, 10 aprile 2026 n. 3034',
    stato: 'lexroom',
    verificataIl: '2026-11-08',
  },
  austrianC826: {
    id: 'austrianC826',
    tipo: 'cgue',
    estremi: 'Corte di giustizia UE, Quarta Sezione, 22 aprile 2021, causa C-826/19, Austrian Airlines',
    stato: 'lexroom',
    verificataIl: '2026-11-06',
  },
  cass17096: {
    id: 'cass17096',
    tipo: 'cassazione',
    estremi: 'Corte di cassazione, sez. III, ordinanza 31 maggio 2026 n. 17096',
    stato: 'lexroom',
    verificataIl: '2026-11-08',
  },
  tribCivitavecchia880: {
    id: 'tribCivitavecchia880',
    tipo: 'merito',
    estremi: 'Tribunale di Civitavecchia, 30 maggio 2024 n. 880',
    stato: 'lexroom',
    verificataIl: '2026-11-06',
  },
  tribCatania828: {
    id: 'tribCatania828',
    tipo: 'merito',
    estremi: 'Tribunale di Catania, sez. IV, 17 febbraio 2026 n. 828',
    stato: 'lexroom',
    verificataIl: '2026-11-08',
  },
  tribCatania957: {
    id: 'tribCatania957',
    tipo: 'merito',
    estremi: 'Tribunale di Catania, 7 febbraio 2025 n. 957',
    stato: 'lexroom',
    verificataIl: '2026-11-06',
  },
  ceskeAerolinie: {
    id: 'ceskeAerolinie',
    tipo: 'cgue',
    estremi: 'Corte di giustizia UE, Nona Sezione, 11 luglio 2019, causa C-502/18, České aerolinie',
    stato: 'lexroom',
    verificataIl: '2026-11-08',
  },
  unitedC561: {
    id: 'unitedC561',
    tipo: 'cgue',
    estremi: 'Corte di giustizia UE, Quarta Sezione, 7 aprile 2022, causa C-561/20, United Airlines',
    stato: 'lexroom',
    verificataIl: '2026-11-08',
  },
  tribMilano9122: {
    id: 'tribMilano9122',
    tipo: 'merito',
    estremi: 'Tribunale di Milano, sez. XI, 9 novembre 2021 n. 9122',
    stato: 'lexroom',
    verificataIl: '2026-11-08',
  },
  tribNapoli1243: {
    id: 'tribNapoli1243',
    tipo: 'merito',
    estremi: 'Tribunale di Napoli, sez. XI, 6 febbraio 2025 n. 1243',
    stato: 'lexroom',
    verificataIl: '2026-11-08',
  },
  cass4261: {
    id: 'cass4261',
    tipo: 'cassazione',
    estremi: 'Corte di cassazione, sez. III, 10 febbraio 2023 n. 4261',
    stato: 'lexroom',
    verificataIl: '2026-11-08',
  },
  cass11948: {
    id: 'cass11948',
    tipo: 'cassazione',
    estremi: 'Corte di cassazione, sez. III, ordinanza 30 aprile 2026 n. 11948',
    stato: 'lexroom',
    verificataIl: '2026-11-08',
  },
  tribCatania3735: {
    id: 'tribCatania3735',
    tipo: 'merito',
    estremi: 'Tribunale di Catania, sez. IV, 4 novembre 2020 n. 3735',
    stato: 'lexroom',
    verificataIl: '2026-11-26',
  },
  tribLamezia373: {
    id: 'tribLamezia373',
    tipo: 'merito',
    estremi: 'Tribunale di Lamezia Terme, sez. I, 12 maggio 2020 n. 373',
    stato: 'lexroom',
    verificataIl: '2026-11-26',
  },
  tribLamezia466: {
    id: 'tribLamezia466',
    tipo: 'merito',
    estremi: 'Tribunale di Lamezia Terme, Sezione Unica, 17 aprile 2026 n. 466',
    stato: 'lexroom',
    verificataIl: '2026-11-26',
  },
  tribVenezia3562: {
    id: 'tribVenezia3562',
    tipo: 'merito',
    estremi: 'Tribunale di Venezia, 10 ottobre 2024 n. 3562',
    stato: 'lexroom',
    verificataIl: '2026-11-08',
  },
  tribMilano3268: {
    id: 'tribMilano3268',
    tipo: 'merito',
    estremi: 'Tribunale di Milano, sez. XI, 17 aprile 2026 n. 3268',
    stato: 'lexroom',
    verificataIl: '2026-11-08',
  },
  tribMilano715: {
    id: 'tribMilano715',
    tipo: 'merito',
    estremi: 'Tribunale di Milano, sez. XI, 27 gennaio 2025 n. 715',
    stato: 'lexroom',
    verificataIl: '2026-11-08',
  },
  tribMilano5940: {
    id: 'tribMilano5940',
    tipo: 'merito',
    estremi: 'Tribunale di Milano, sez. XI, 6 luglio 2022 n. 5940',
    stato: 'lexroom',
    verificataIl: '2026-11-08',
  },
  tribMilano5040: {
    id: 'tribMilano5040',
    tipo: 'merito',
    estremi: 'Tribunale di Milano, sez. XI, 19 giugno 2025 n. 5040',
    stato: 'lexroom',
    verificataIl: '2026-11-26',
  },
  tribMilano3320: {
    id: 'tribMilano3320',
    tipo: 'merito',
    estremi: 'Tribunale di Milano, 21 aprile 2026 n. 3320',
    stato: 'lexroom',
    verificataIl: '2026-11-08',
  },
  mcdonagh: {
    id: 'mcdonagh',
    tipo: 'cgue',
    estremi: 'Corte di giustizia UE, Terza Sezione, 31 gennaio 2013, causa C-12/11, McDonagh',
    stato: 'lexroom',
    verificataIl: '2026-11-08',
  },
  austrianC49: {
    id: 'austrianC49',
    tipo: 'cgue',
    estremi: 'Corte di giustizia UE, Terza Sezione, 8 giugno 2023, causa C-49/22, Austrian Airlines',
    stato: 'lexroom',
    verificataIl: '2026-11-08',
  },
  rusu: {
    id: 'rusu',
    tipo: 'cgue',
    estremi: 'Corte di giustizia UE, Ottava Sezione, 29 luglio 2019, causa C-354/18, Rusu',
    stato: 'integrale',
    url: 'https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:62018CJ0354',
    verificataIl: '2026-12-10',
  },
  cass9474: {
    id: 'cass9474',
    tipo: 'cassazione',
    estremi: 'Corte di cassazione, sez. III, 9 aprile 2021 n. 9474',
    stato: 'lexroom',
    verificataIl: '2026-11-27',
  },
  appRoma6609: {
    id: 'appRoma6609',
    tipo: 'merito',
    estremi: "Corte d'appello di Roma, sez. III, sentenza n. 6609/2021, pubblicata il 7 ottobre 2021",
    stato: 'lexroom',
    verificataIl: '2026-11-27',
  },
  tribPalermo853: {
    id: 'tribPalermo853',
    tipo: 'merito',
    estremi: 'Tribunale di Palermo, 9 febbraio 2024 n. 853',
    stato: 'lexroom',
    verificataIl: '2026-11-08',
  },
  tribPalermo3001: {
    id: 'tribPalermo3001',
    tipo: 'merito',
    estremi: 'Tribunale di Palermo, sez. V, 7 maggio 2026 n. 3001',
    stato: 'lexroom',
    verificataIl: '2026-11-27',
  },
  tribRimini644: {
    id: 'tribRimini644',
    tipo: 'merito',
    estremi: 'Tribunale di Rimini, 21 giugno 2024 n. 644',
    stato: 'lexroom',
    verificataIl: '2026-11-08',
  },
  tribBrindisi1068: {
    id: 'tribBrindisi1068',
    tipo: 'merito',
    estremi: 'Tribunale di Brindisi, 20 giugno 2024 n. 1068',
    stato: 'lexroom',
    verificataIl: '2026-11-08',
  },
  tribRoma8702: {
    id: 'tribRoma8702',
    tipo: 'merito',
    estremi: 'Tribunale di Roma, 22 maggio 2024 n. 8702',
    stato: 'lexroom',
    verificataIl: '2026-11-27',
  },
  tribFirenze3404: {
    id: 'tribFirenze3404',
    tipo: 'merito',
    estremi: 'Tribunale di Firenze, 19 novembre 2023 n. 3404',
    stato: 'lexroom',
    verificataIl: '2026-11-27',
  },
  tribPisa573: {
    id: 'tribPisa573',
    tipo: 'merito',
    estremi: 'Tribunale di Pisa, 24 aprile 2024 n. 573',
    stato: 'lexroom',
    verificataIl: '2026-11-27',
  },
  sataC308: {
    id: 'sataC308',
    tipo: 'cgue',
    estremi: 'Corte di giustizia UE, Ottava Sezione, 7 luglio 2022, causa C-308/21, SATA International – Azores Airlines',
    stato: 'lexroom',
    verificataIl: '2026-11-08',
  },
  finnairC832: {
    id: 'finnairC832',
    tipo: 'cgue',
    estremi: 'Corte di giustizia UE, Ottava Sezione, 12 marzo 2020, causa C-832/18, Finnair',
    stato: 'lexroom',
    verificataIl: '2026-11-26',
  },
  tribCatania1301: {
    id: 'tribCatania1301',
    tipo: 'merito',
    estremi: 'Tribunale di Catania, sez. IV, 22 marzo 2023 n. 1301',
    stato: 'lexroom',
    verificataIl: '2026-11-08',
  },
  tribBusto904: {
    id: 'tribBusto904',
    tipo: 'merito',
    estremi: 'Tribunale di Busto Arsizio, sez. III, sentenza n. 904/2019, pubblicata l\'11 giugno 2019',
    stato: 'lexroom',
    verificataIl: '2026-11-26',
  },
  tribLamezia490: {
    id: 'tribLamezia490',
    tipo: 'merito',
    estremi: 'Tribunale di Lamezia Terme, 23 aprile 2026 n. 490',
    stato: 'lexroom',
    verificataIl: '2026-11-08',
  },
  tribNapoli7170: {
    id: 'tribNapoli7170',
    tipo: 'merito',
    estremi: 'Tribunale di Napoli, 16 luglio 2025 n. 7170',
    stato: 'lexroom',
    verificataIl: '2026-11-08',
  },
  moens: {
    id: 'moens',
    tipo: 'cgue',
    estremi: 'Corte di giustizia UE, Quarta Sezione, 26 giugno 2019, causa C-159/18, Moens',
    stato: 'lexroom',
    verificataIl: '2026-11-08',
  },
  tribNapoli6543: {
    id: 'tribNapoli6543',
    tipo: 'merito',
    estremi: 'Tribunale di Napoli, 23 aprile 2026 n. 6543',
    stato: 'lexroom',
    verificataIl: '2026-11-08',
  },
  tribBergamo2017: {
    id: 'tribBergamo2017',
    tipo: 'merito',
    estremi: 'Tribunale di Bergamo, sez. IV, 31 ottobre 2024 n. 2017',
    stato: 'lexroom',
    verificataIl: '2026-11-08',
  },
  tribBologna2090: {
    id: 'tribBologna2090',
    tipo: 'merito',
    estremi: 'Tribunale di Bologna, sez. II, 18 ottobre 2023 n. 2090',
    stato: 'lexroom',
    verificataIl: '2026-11-08',
  },
  tribSMCV4773: {
    id: 'tribSMCV4773',
    tipo: 'merito',
    estremi: 'Tribunale di Santa Maria Capua Vetere, sez. I, 28 dicembre 2022 n. 4773',
    stato: 'lexroom',
    verificataIl: '2026-11-08',
  },
} as const satisfies Record<string, Fonte>

export type FonteId = keyof typeof fonti

export function fonte(id: FonteId): Fonte {
  return fonti[id]
}
