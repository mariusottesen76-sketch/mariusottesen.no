import { faginnleggDetailPath } from "../lib/faginnlegg-types";
import type { RelevantVidereLink } from "../lib/faginnlegg-relevant-videre";
import { ROW_JULEKALENDER_LIVE_URL } from "../lib/row-solutions-brand";
import { SMB_SALGSFLYT_PILOT_PATH } from "../lib/smb-salgsflyt-brand";
import { buildAiValueLabRelevantVidere } from "./ai-value-lab-faginnlegg-serie";
import { BOK_ROUTE } from "./bok-prosjekt-innhold";

/** Intern cluster-inndeling for Core Authority Set v1.0 — vises aldri i UI. */
export type FaginnleggAuthorityCluster =
  | "kommersiell-salg"
  | "ledelse-mennesker"
  | "strategi-endring"
  | "crm-data"
  | "ai-implementering";

export type FaginnleggAuthorityRole = "cornerstone" | "core-support" | "secondary-support";

export interface FaginnleggAuthorityEntry {
  slug: string;
  cluster: FaginnleggAuthorityCluster;
  role: FaginnleggAuthorityRole;
  /** Primære søke-/svarintents artikkelen eier (intern planlegging). */
  ownedIntents: string[];
  coreSupportSlugs?: string[];
  secondarySupportSlugs?: string[];
  relevantVidere?: RelevantVidereLink[];
}

function articleLink(slug: string, label: { no: string; en: string }): RelevantVidereLink {
  return { href: faginnleggDetailPath(slug), label };
}

/** Sentralt authority-kart — Core Authority Set v1.0 + støtteartikler (data only i fase 4B.1). */
export const FAGINNLEGG_AUTHORITY: Record<string, FaginnleggAuthorityEntry> = {
  "ai-value-lab-share-tell-learn-2026-11": {
    slug: "ai-value-lab-share-tell-learn-2026-11",
    cluster: "ai-implementering",
    role: "core-support",
    ownedIntents: [
      "AI Value Lab Oslo",
      "erfaringsdeling",
      "praktisk AI",
      "arbeidsprosess",
      "kommersiell verdi",
      "MCP",
    ],
    coreSupportSlugs: [
      "ai-value-lab-01",
      "ai-value-lab-munch-kickoff-01",
      "ai-needs-first-tannklinikk-case-01",
      "ai-value-lab-smb-praksis-2026-06",
    ],
    secondarySupportSlugs: ["nar-alle-kan-bygge-fuse-2026-11", "bi-genai-avslutning-master-2026-06"],
    relevantVidere: buildAiValueLabRelevantVidere("ai-value-lab-share-tell-learn-2026-11"),
  },
  "ai-value-lab-munch-kickoff-01": {
    slug: "ai-value-lab-munch-kickoff-01",
    cluster: "ai-implementering",
    role: "core-support",
    ownedIntents: ["AI Value Lab Oslo", "ansvarlig AI", "kommunikasjon", "trygghet", "Munch kickoff"],
    coreSupportSlugs: ["ai-value-lab-01", "ai-value-lab-share-tell-learn-2026-11"],
    secondarySupportSlugs: ["ai-needs-first-tannklinikk-case-01", "bi-genai-avslutning-master-2026-06"],
    relevantVidere: buildAiValueLabRelevantVidere("ai-value-lab-munch-kickoff-01"),
  },
  "ai-value-lab-smb-praksis-2026-06": {
    slug: "ai-value-lab-smb-praksis-2026-06",
    cluster: "ai-implementering",
    role: "core-support",
    ownedIntents: ["AI Value Lab Oslo", "SMB", "praktisk verdi", "arbeidsprosesser", "brukscase"],
    coreSupportSlugs: ["ai-value-lab-01", "ai-value-lab-share-tell-learn-2026-11"],
    secondarySupportSlugs: ["fra-pilot-til-skalering-01", "hvor-mye-salg-virksomheten-glipp-av-2026-10"],
    relevantVidere: buildAiValueLabRelevantVidere("ai-value-lab-smb-praksis-2026-06", [
      { href: "/salgsflyt-sjekken", label: { no: "Se prosjektet: SMB Salgsflyt-sjekken", en: "See project: SMB Sales Flow Check" } },
      articleLink("fra-pilot-til-skalering-01", {
        no: "Les også: Fra pilot til skalering",
        en: "Read also: From pilot to scale",
      }),
    ]),
  },
  "hva-sier-ai-om-bedriften-din-2026-11": {
    slug: "hva-sier-ai-om-bedriften-din-2026-11",
    cluster: "ai-implementering",
    role: "core-support",
    ownedIntents: [
      "AEO",
      "GEO",
      "AI Discovery",
      "synlighet i AI",
      "salgscoaching",
      "ChatGPT leverandørsøk",
      "digital synlighet",
    ],
    coreSupportSlugs: [
      "alle-snakker-ai-01",
      "nar-alle-kan-bygge-fuse-2026-11",
      "hvor-mye-salg-virksomheten-glipp-av-2026-10",
    ],
    secondarySupportSlugs: ["salgsledelse-i-praksis-2026-08", "bedre-data-beslutninger-tech-frokost-2026-08"],
    relevantVidere: [
      { href: "/ai-discovery", label: { no: "Se prosjektet: AI Discovery", en: "See project: AI Discovery" } },
      { href: "/row-solutions", label: { no: "Se Row Solutions i porteføljen", en: "See Row Solutions in the portfolio" } },
      articleLink("nar-alle-kan-bygge-fuse-2026-11", {
        no: "Les også: Når alle kan bygge, hva bør vi bygge?",
        en: "Read also: When everyone can build, what should we build?",
      }),
      articleLink("salgsledelse-i-praksis-2026-08", {
        no: "Les også: Salgsledelse i praksis",
        en: "Read also: Sales leadership in practice",
      }),
    ],
  },
  "nar-alle-kan-bygge-fuse-2026-11": {
    slug: "nar-alle-kan-bygge-fuse-2026-11",
    cluster: "ai-implementering",
    role: "secondary-support",
    ownedIntents: [
      "AI produktutvikling",
      "Fuse",
      "prioritering AI",
      "prototype til produkt",
      "eksperimentering til verdi",
    ],
    coreSupportSlugs: [
      "skalar-innovasjon-ideer-verdi-2026-10",
      "fra-pilot-til-skalering-01",
      "femti-ar-skrevet-bok-2026-11",
    ],
    relevantVidere: [
      { href: BOK_ROUTE.no, label: { no: "Les om VerdisKIftet", en: "About VerdisKIftet" } },
      articleLink("skalar-innovasjon-ideer-verdi-2026-10", {
        no: "Les også: Hvorfor blir så mange gode ideer aldri til varig verdi?",
        en: "Read also: Why do so many good ideas never become lasting value?",
      }),
      articleLink("fra-pilot-til-skalering-01", {
        no: "Les også: Fra pilot til skalering – hvorfor så mange AI-initiativer stopper",
        en: "Read also: From pilot to scale – why so many AI initiatives stall",
      }),
      articleLink("praktisk-oppskrift-skalering-01", {
        no: "Les også: Praktisk oppskrift på skalering",
        en: "Read also: A practical recipe for scaling",
      }),
      { href: "/consulting", label: { no: "Se Consulting – praktisk KI", en: "See consulting – practical AI" } },
    ],
  },
  "femti-ar-skrevet-bok-2026-11": {
    slug: "femti-ar-skrevet-bok-2026-11",
    cluster: "strategi-endring",
    role: "core-support",
    ownedIntents: [
      "VerdisKIftet",
      "fagbok Marius Ottesen",
      "testleser bok",
      "strategi og transformasjon bok",
    ],
    coreSupportSlugs: [
      "fra-strategi-til-gjennomforing-2026-09",
      "forbedre-arbeidsmaten-tenke-pa-nytt-2026-10",
      "det-virksomheten-enna-ikke-ser-2026-09",
    ],
    relevantVidere: [
      { href: BOK_ROUTE.no, label: { no: "Les om VerdisKIftet", en: "About VerdisKIftet" } },
      articleLink("fra-strategi-til-gjennomforing-2026-09", {
        no: "Les også: Fra strategi til gjennomføring",
        en: "Read also: From strategy to execution",
      }),
      articleLink("forbedre-arbeidsmaten-tenke-pa-nytt-2026-10", {
        no: "Les også: Forbedre arbeidsmåten – eller tenke den på nytt?",
        en: "Read also: Improve the way of working — or rethink it?",
      }),
      { href: "/faginnlegg", label: { no: "Faginnlegg", en: "Articles" } },
    ],
  },
  "row-julekalenderen-2026-2026-11": {
    slug: "row-julekalenderen-2026-2026-11",
    cluster: "kommersiell-salg",
    role: "core-support",
    ownedIntents: [
      "ROW-kalenderen",
      "adventskalender",
      "kundereise",
      "kommersiell flyt",
      "Row Solutions",
      "digital kundeinteraksjon",
    ],
    coreSupportSlugs: [
      "fornoyd-kunde-lojal-kunde-2026-09",
      "de-beste-kommersielle-grepene-2026-09",
    ],
    secondarySupportSlugs: ["hvor-mye-salg-virksomheten-glipp-av-2026-10"],
    relevantVidere: [
      { href: "/row-julekalenderen-2026", label: { no: "Se porteføljecasen: ROW-kalenderen 2026", en: "See portfolio case: ROW Calendar 2026" } },
      { href: ROW_JULEKALENDER_LIVE_URL, label: { no: "Opplev ROW-kalenderen", en: "Experience the ROW calendar" } },
      { href: "/row-solutions", label: { no: "Row Solutions – plattform og samarbeid", en: "Row Solutions – platform and collaboration" } },
      articleLink("fornoyd-kunde-lojal-kunde-2026-09", {
        no: "Les også: Fornøyd kunde, lojal kunde",
        en: "Read also: Satisfied customer, loyal customer",
      }),
    ],
  },
  "hvor-mye-salg-virksomheten-glipp-av-2026-10": {
    slug: "hvor-mye-salg-virksomheten-glipp-av-2026-10",
    cluster: "kommersiell-salg",
    role: "core-support",
    ownedIntents: [
      "tapt salgspotensial",
      "salgsflyt SMB",
      "SMB Salgsflyt-sjekken",
      "salgsfriksjon",
      "kommersiell diagnose",
    ],
    coreSupportSlugs: [
      "salgsledelse-i-praksis-2026-08",
      "crm-mer-enn-et-systemprosjekt-2026-09",
      "row-julekalenderen-2026-2026-11",
    ],
    relevantVidere: [
      { href: SMB_SALGSFLYT_PILOT_PATH, label: { no: "Se prosjektet: SMB Salgsflyt-sjekken 2.0", en: "See project: SMB Sales Flow Check 2.0" } },
      articleLink("crm-mer-enn-et-systemprosjekt-2026-09", {
        no: "Les også: CRM er mer enn et systemprosjekt",
        en: "Read also: CRM is more than a system project",
      }),
      articleLink("salgsledelse-i-praksis-2026-08", {
        no: "Les også: Salgsledelse i praksis",
        en: "Read also: Sales leadership in practice",
      }),
      { href: "/consulting", label: { no: "Se Consulting", en: "See consulting" } },
    ],
  },
  "salgsledelse-i-praksis-2026-08": {
    slug: "salgsledelse-i-praksis-2026-08",
    cluster: "kommersiell-salg",
    role: "cornerstone",
    ownedIntents: [
      "god salgsledelse",
      "salgsledelse i praksis",
      "KPI i salgsledelse",
      "pipeline vs coaching",
      "prioritere kunder",
      "kommersiell dømmekraft",
      "datadrevet salgsledelse",
    ],
    coreSupportSlugs: [
      "trykk-prestasjon-kommersiell-ledelse-2026-05",
      "verdier-kultur-kommersiell-ledelse-2026-06",
      "crm-mer-enn-et-systemprosjekt-2026-09",
      "hvor-mye-salg-virksomheten-glipp-av-2026-10",
    ],
    secondarySupportSlugs: [
      "control-tower-verdikjede-ledelse-2026-08",
      "frastotende-salg-2026-01",
      "fornoyd-kunde-lojal-kunde-2026-09",
    ],
    relevantVidere: [
      articleLink("fra-data-til-beslutning-2026-09", {
        no: "Les også: Fra data til beslutning",
        en: "Read also: From data to decision",
      }),
      articleLink("crm-mer-enn-et-systemprosjekt-2026-09", {
        no: "Les også: CRM er mer enn et systemprosjekt",
        en: "Read also: CRM is more than a system project",
      }),
      {
        href: "/resultater",
        label: { no: "Se dokumenterte lederresultater", en: "See documented leadership results" },
      },
      { href: "/psc", label: { no: "Se prosjektet: The Predictive Sales Coach", en: "See project: The Predictive Sales Coach" } },
    ],
  },
  "control-tower-verdikjede-ledelse-2026-08": {
    slug: "control-tower-verdikjede-ledelse-2026-08",
    cluster: "kommersiell-salg",
    role: "cornerstone",
    ownedIntents: [
      "leder uten linjeansvar",
      "styring på tvers",
      "verdikjedeledelse",
      "signal til handling",
      "kommersiell og operasjonell ledelse",
    ],
    coreSupportSlugs: [
      "control-tower-operasjon-kommers-2026-07",
      "salgsledelse-i-praksis-2026-08",
      "crm-mer-enn-et-systemprosjekt-2026-09",
    ],
    secondarySupportSlugs: ["fra-strategi-til-gjennomforing-2026-09"],
    relevantVidere: [
      articleLink("fra-data-til-beslutning-2026-09", {
        no: "Les også: Fra data til beslutning",
        en: "Read also: From data to decision",
      }),
      articleLink("fra-strategi-til-gjennomforing-2026-09", {
        no: "Les også: Fra strategi til gjennomføring",
        en: "Read also: From strategy to execution",
      }),
      { href: "/resultater", label: { no: "Se dokumenterte resultater", en: "See documented results" } },
      { href: "/control-tower", label: { no: "Se prosjektet: Control Tower", en: "See project: Control Tower" } },
    ],
  },
  "control-tower-operasjon-kommers-2026-07": {
    slug: "control-tower-operasjon-kommers-2026-07",
    cluster: "kommersiell-salg",
    role: "core-support",
    ownedIntents: [
      "operasjon og kommers",
      "Control Tower",
      "COO",
      "operativ og kommersiell styring",
      "signal til handling",
    ],
    coreSupportSlugs: ["control-tower-verdikjede-ledelse-2026-08"],
    relevantVidere: [
      { href: "/control-tower", label: { no: "Se prosjektet: Control Tower", en: "See project: Control Tower" } },
      articleLink("control-tower-verdikjede-ledelse-2026-08", {
        no: "Les også: Når du som leder ikke eier hele verdikjeden",
        en: "Read also: When you as a leader do not own the entire value chain",
      }),
      articleLink("fra-data-til-beslutning-2026-09", {
        no: "Les også: Fra data til beslutning",
        en: "Read also: From data to decision",
      }),
    ],
  },
  "psykologisk-trygghet-krav-2026-01": {
    slug: "psykologisk-trygghet-krav-2026-01",
    cluster: "ledelse-mennesker",
    role: "cornerstone",
    ownedIntents: [
      "psykologisk trygghet i ledelse",
      "trygghet og krav",
      "prestasjonskultur",
      "høye forventninger og respekt",
    ],
    coreSupportSlugs: [
      "nar-en-feil-blir-hele-historien-2026-09",
      "kjeft-psykologisk-trygghet-01",
      "du-arver-laget-landslag-2026-07",
      "verdier-kultur-kommersiell-ledelse-2026-06",
    ],
    secondarySupportSlugs: ["trykk-prestasjon-kommersiell-ledelse-2026-05"],
    relevantVidere: [
      articleLink("nar-en-feil-blir-hele-historien-2026-09", {
        no: "Les også: Når én feil blir hele historien",
        en: "Read also: When one mistake becomes the whole story",
      }),
      articleLink("du-arver-laget-landslag-2026-07", {
        no: "Les også: Du arver laget. Du eier utviklingen.",
        en: "Read also: You inherit the team. You own the development.",
      }),
      { href: "/flowsignal", label: { no: "Se prosjektet: FlowSignal", en: "See project: FlowSignal" } },
      { href: "/referanser", label: { no: "Se referanser", en: "See references" } },
      { href: "/consulting", label: { no: "Se Consulting", en: "See consulting" } },
    ],
  },
  "du-arver-laget-landslag-2026-07": {
    slug: "du-arver-laget-landslag-2026-07",
    cluster: "ledelse-mennesker",
    role: "cornerstone",
    ownedIntents: [
      "arve team som leder",
      "teamutvikling",
      "leder eier utvikling",
      "idrett og arbeidsliv",
    ],
    coreSupportSlugs: [
      "psykologisk-trygghet-krav-2026-01",
      "verdensklasse-bygges-sammen-cnn-2026-07",
      "pappa-forst-trener-etterpa-2026-01",
    ],
    secondarySupportSlugs: ["kong-harald-startnummer-en-2026-08"],
    relevantVidere: [
      articleLink("psykologisk-trygghet-krav-2026-01", {
        no: "Les også: Psykologisk trygghet er ikke fravær av krav",
        en: "Read also: Psychological safety is not the absence of demands",
      }),
      { href: "/erfaring", label: { no: "Se erfaring", en: "See experience" } },
      { href: "/consulting", label: { no: "Se Consulting", en: "See consulting" } },
    ],
  },
  "fra-strategi-til-gjennomforing-2026-09": {
    slug: "fra-strategi-til-gjennomforing-2026-09",
    cluster: "strategi-endring",
    role: "cornerstone",
    ownedIntents: [
      "strategiimplementering",
      "fra strategi til handling",
      "gjennomføringsevne",
      "ledergruppens rolle",
      "lederrytme",
      "intensjons-atferdsgap organisasjon",
    ],
    coreSupportSlugs: [
      "alle-enige-ingen-gjor-noe-01",
      "forbedre-arbeidsmaten-tenke-pa-nytt-2026-10",
      "gronne-exceltall-transformasjon-2026-05",
      "tillit-endring-gjennomforing-2025-01",
      "fra-data-til-beslutning-2026-09",
    ],
    secondarySupportSlugs: ["ai-mottaker-endringsledelse-2026-08"],
    relevantVidere: [
      articleLink("forbedre-arbeidsmaten-tenke-pa-nytt-2026-10", {
        no: "Les også: Forbedre arbeidsmåten – eller tenke den på nytt?",
        en: "Read also: Improve the way we work – or rethink it?",
      }),
      articleLink("fra-data-til-beslutning-2026-09", {
        no: "Les også: Fra data til beslutning",
        en: "Read also: From data to decision",
      }),
      articleLink("alle-enige-ingen-gjor-noe-01", {
        no: "Les også: Alle er enige. Ingen gjør noe.",
        en: "Read also: Everyone agrees. No one acts.",
      }),
      { href: "/erfaring", label: { no: "Se erfaring", en: "See experience" } },
    ],
  },
  "fra-data-til-beslutning-2026-09": {
    slug: "fra-data-til-beslutning-2026-09",
    cluster: "strategi-endring",
    role: "cornerstone",
    ownedIntents: [
      "datadrevet ledelse",
      "fra data til beslutning",
      "beslutningsstøtte",
      "signal til handling",
      "KPI og prioritering",
      "beslutningsrytme ledergruppe",
    ],
    coreSupportSlugs: [
      "fra-strategi-til-gjennomforing-2026-09",
      "det-virksomheten-enna-ikke-ser-2026-09",
      "crm-mer-enn-et-systemprosjekt-2026-09",
      "salgsledelse-i-praksis-2026-08",
      "bedre-data-beslutninger-tech-frokost-2026-08",
    ],
    secondarySupportSlugs: ["control-tower-verdikjede-ledelse-2026-08", "fornoyd-kunde-lojal-kunde-2026-09"],
    relevantVidere: [
      articleLink("det-virksomheten-enna-ikke-ser-2026-09", {
        no: "Det virksomheten ennå ikke ser",
        en: "What the organisation has not yet seen",
      }),
      articleLink("fra-strategi-til-gjennomforing-2026-09", {
        no: "Fra strategi til gjennomføring",
        en: "From strategy to execution",
      }),
      articleLink("crm-mer-enn-et-systemprosjekt-2026-09", {
        no: "CRM er mer enn et systemprosjekt",
        en: "CRM is more than a system project",
      }),
      { href: "/control-tower", label: { no: "Control Tower – Decision & Execution Intelligence", en: "Control Tower – Decision & Execution Intelligence" } },
    ],
  },
  "tillit-endring-gjennomforing-2025-01": {
    slug: "tillit-endring-gjennomforing-2025-01",
    cluster: "strategi-endring",
    role: "cornerstone",
    ownedIntents: [
      "endringsmotstand",
      "folk motsetter seg endring",
      "tillit i endring",
      "kommunisere endring",
      "endringsledelse praksis",
    ],
    coreSupportSlugs: ["fra-strategi-til-gjennomforing-2026-09", "ai-mottaker-endringsledelse-2026-08"],
    secondarySupportSlugs: ["alle-enige-ingen-gjor-noe-01"],
    relevantVidere: [
      articleLink("fra-strategi-til-gjennomforing-2026-09", {
        no: "Les også: Fra strategi til gjennomføring",
        en: "Read also: From strategy to execution",
      }),
      { href: "/erfaring", label: { no: "Se erfaring", en: "See experience" } },
      { href: "/consulting", label: { no: "Se Consulting", en: "See consulting" } },
    ],
  },
  "crm-mer-enn-et-systemprosjekt-2026-09": {
    slug: "crm-mer-enn-et-systemprosjekt-2026-09",
    cluster: "crm-data",
    role: "cornerstone",
    ownedIntents: [
      "CRM-adopsjon",
      "CRM som lederoppgave",
      "CRM arbeidsflyt",
      "felles kundebilde",
      "CRM datakvalitet",
    ],
    coreSupportSlugs: [
      "crm-genai-medspiller-knowit-2026-06",
      "salgsledelse-i-praksis-2026-08",
      "bedre-data-beslutninger-tech-frokost-2026-08",
    ],
    secondarySupportSlugs: ["data-kontekst-rag-01"],
    relevantVidere: [
      articleLink("fornoyd-kunde-lojal-kunde-2026-09", {
        no: "Les også: En fornøyd kunde er ikke nødvendigvis en lojal kunde",
        en: "Read also: A satisfied customer is not necessarily a loyal customer",
      }),
      articleLink("fra-data-til-beslutning-2026-09", {
        no: "Les også: Fra data til beslutning",
        en: "Read also: From data to decision",
      }),
      articleLink("salgsledelse-i-praksis-2026-08", {
        no: "Les også: Salgsledelse i praksis",
        en: "Read also: Sales leadership in practice",
      }),
      { href: "/erfaring", label: { no: "Se erfaring", en: "See experience" } },
      { href: SMB_SALGSFLYT_PILOT_PATH, label: { no: "Se prosjektet: SMB Salgsflyt-sjekken 2.0", en: "See project: SMB Sales Flow Check 2.0" } },
    ],
  },
  "ai-needs-first-tannklinikk-case-01": {
    slug: "ai-needs-first-tannklinikk-case-01",
    cluster: "ai-implementering",
    role: "cornerstone",
    ownedIntents: [
      "starte med AI",
      "AI needs-first",
      "AI forretningsproblem",
      "AI prioritering",
      "feil rekkefølge AI-prosjekt",
      "AI Value Lab Oslo",
    ],
    coreSupportSlugs: [
      "ai-value-lab-munch-kickoff-01",
      "ai-value-lab-01",
      "ai-prosjekt-forretningsproblem-tegneserie-2026-05",
      "ai-ready-virksomhet-01",
      "econa-ai-kundereise-arbeidsflyt-01",
    ],
    secondarySupportSlugs: ["fra-pilot-til-skalering-01", "praktisk-oppskrift-skalering-01"],
    relevantVidere: buildAiValueLabRelevantVidere("ai-needs-first-tannklinikk-case-01", [
      articleLink("praktisk-oppskrift-skalering-01", {
        no: "Les også: Fra pilot til skalering – en praktisk oppskrift for ledere",
        en: "Read also: From pilot to scale – a practical recipe for leaders",
      }),
      {
        href: "/skoyenasen-tannklinikk",
        label: { no: "Se caset: Skøyenåsen Tannklinikk", en: "See case: Skøyenåsen Dental Clinic" },
      },
    ]),
  },
  "praktisk-oppskrift-skalering-01": {
    slug: "praktisk-oppskrift-skalering-01",
    cluster: "ai-implementering",
    role: "cornerstone",
    ownedIntents: [
      "skalere AI",
      "fra pilot til produksjon",
      "AI eierskap",
      "prosessendring AI",
      "AI governance før skalering",
    ],
    coreSupportSlugs: ["fra-pilot-til-skalering-01", "ai-ready-virksomhet-01", "ai-governance-i-praksis-01"],
    secondarySupportSlugs: ["fra-verktoy-til-system-01"],
    relevantVidere: [
      articleLink("ai-governance-i-praksis-01", {
        no: "Les også: AI-governance i praksis",
        en: "Read also: AI governance in practice",
      }),
      {
        href: "/ai-transformation-value-realization",
        label: {
          no: "Se prosjektet: AI Transformation & Value Realization",
          en: "See project: AI Transformation & Value Realization",
        },
      },
      { href: "/prosjekter", label: { no: "Se AI-prosjekter", en: "See AI projects" } },
      { href: "/consulting", label: { no: "Se Consulting", en: "See consulting" } },
    ],
  },
  /** CORE SUPPORT — registrert for senere lenking, ikke synlig som rolle. */
  "alle-enige-ingen-gjor-noe-01": {
    slug: "alle-enige-ingen-gjor-noe-01",
    cluster: "strategi-endring",
    role: "core-support",
    ownedIntents: ["enighet er ikke handling", "intensjons-atferdsgap"],
    coreSupportSlugs: [],
  },
  "ai-governance-i-praksis-01": {
    slug: "ai-governance-i-praksis-01",
    cluster: "ai-implementering",
    role: "core-support",
    ownedIntents: ["AI governance praksis", "human in the loop", "beslutningsrom AI"],
    coreSupportSlugs: [],
    relevantVidere: [
      {
        href: "/ai-transformation-value-realization",
        label: {
          no: "AI Transformation & Value Realization",
          en: "AI Transformation & Value Realization",
        },
      },
      {
        href: "/ai-readiness-scan",
        label: { no: "AI Readiness Scan", en: "AI Readiness Scan" },
      },
      articleLink("ai-needs-first-tannklinikk-case-01", {
        no: "De fleste starter feil med AI",
        en: "Most people start wrong with AI",
      }),
    ],
  },
  "bedre-data-beslutninger-tech-frokost-2026-08": {
    slug: "bedre-data-beslutninger-tech-frokost-2026-08",
    cluster: "crm-data",
    role: "secondary-support",
    ownedIntents: ["bedre data bedre beslutninger", "data drevet virksomhet"],
    coreSupportSlugs: [],
    relevantVidere: [
      articleLink("fra-data-til-beslutning-2026-09", {
        no: "Fra data til beslutning",
        en: "From data to decision",
      }),
      { href: "/prosjekter", label: { no: "AI-prosjekter", en: "AI projects" } },
      { href: "/consulting", label: { no: "Consulting", en: "Consulting" } },
    ],
  },
  "obf-2026-oppsummering-2026-09": {
    slug: "obf-2026-oppsummering-2026-09",
    cluster: "strategi-endring",
    role: "secondary-support",
    ownedIntents: [
      "OBF 2026 oppsummering",
      "The Human Edge oppsummering",
      "dømmekraft prioritering AI",
      "OBF 2027 Clarity",
    ],
    coreSupportSlugs: ["obf-2026-dag-2-2026-09", "obf-2026-dag-1-2026-09", "obf-2026-human-edge-2026-09"],
    relevantVidere: [
      articleLink("fornoyd-kunde-lojal-kunde-2026-09", {
        no: "Les også: En fornøyd kunde er ikke nødvendigvis en lojal kunde",
        en: "Read also: A satisfied customer is not necessarily a loyal customer",
      }),
      articleLink("obf-2026-dag-2-2026-09", {
        no: "Les også: Refleksjoner fra dag 2 på OBF 2026",
        en: "Read also: Reflections from day 2 at OBF 2026",
      }),
      articleLink("obf-2026-dag-1-2026-09", {
        no: "Les også: Refleksjoner fra dag 1 på OBF 2026",
        en: "Read also: Reflections from day 1 at OBF 2026",
      }),
      { href: "https://www.obforum.com/", label: { no: "Oslo Business Forum", en: "Oslo Business Forum" } },
    ],
  },
  "obf-2026-dag-2-2026-09": {
    slug: "obf-2026-dag-2-2026-09",
    cluster: "strategi-endring",
    role: "secondary-support",
    ownedIntents: [
      "OBF 2026 dag 2",
      "dømmekraft og kapasitet",
      "Ståle Solbakken lagprestasjon",
      "AI og beslutninger",
      "OBF 2027 Clarity",
    ],
    coreSupportSlugs: ["obf-2026-oppsummering-2026-09", "obf-2026-dag-1-2026-09", "obf-2026-human-edge-2026-09"],
    relevantVidere: [
      articleLink("obf-2026-oppsummering-2026-09", {
        no: "Les også: Når scenelyset slukkes – oppsummering OBF 2026",
        en: "Read also: When the stage lights go out – OBF 2026 summary",
      }),
      articleLink("obf-2026-dag-1-2026-09", {
        no: "Les også: Refleksjoner fra dag 1 på OBF 2026",
        en: "Read also: Reflections from day 1 at OBF 2026",
      }),
      articleLink("fra-strategi-til-gjennomforing-2026-09", {
        no: "Les også: Fra strategi til gjennomføring",
        en: "Read also: From strategy to execution",
      }),
      { href: "/consulting", label: { no: "Se consulting-tilbud", en: "See consulting offerings" } },
    ],
  },
  "obf-2026-dag-1-2026-09": {
    slug: "obf-2026-dag-1-2026-09",
    cluster: "strategi-endring",
    role: "secondary-support",
    ownedIntents: [
      "OBF 2026 dag 1",
      "Gary Hamel ledelse",
      "human beings as resourceful",
      "teknologi og ledelse",
      "transformasjon og AI",
    ],
    coreSupportSlugs: ["obf-2026-oppsummering-2026-09", "obf-2026-dag-2-2026-09", "obf-2026-human-edge-2026-09", "fra-strategi-til-gjennomforing-2026-09"],
    relevantVidere: [
      articleLink("obf-2026-oppsummering-2026-09", {
        no: "Les også: Når scenelyset slukkes – oppsummering OBF 2026",
        en: "Read also: When the stage lights go out – OBF 2026 summary",
      }),
      articleLink("obf-2026-dag-2-2026-09", {
        no: "Les også: Refleksjoner fra dag 2 på OBF 2026",
        en: "Read also: Reflections from day 2 at OBF 2026",
      }),
      articleLink("obf-2026-human-edge-2026-09", {
        no: "Les også: OBF 2026 – The Human Edge (forventninger)",
        en: "Read also: OBF 2026 – The Human Edge (expectations)",
      }),
      articleLink("fra-strategi-til-gjennomforing-2026-09", {
        no: "Les også: Fra strategi til gjennomføring",
        en: "Read also: From strategy to execution",
      }),
      { href: "/consulting", label: { no: "Se consulting-tilbud", en: "See consulting offerings" } },
    ],
  },
  "obf-2026-human-edge-2026-09": {
    slug: "obf-2026-human-edge-2026-09",
    cluster: "strategi-endring",
    role: "secondary-support",
    ownedIntents: [
      "Oslo Business Forum 2026",
      "The Human Edge",
      "AI hype til forretningsverdi",
      "lederrolle og AI",
    ],
    coreSupportSlugs: ["obf-2026-oppsummering-2026-09", "obf-2026-dag-2-2026-09", "obf-2026-dag-1-2026-09", "fra-strategi-til-gjennomforing-2026-09", "obf-2025-big-shift-01"],
    relevantVidere: [
      articleLink("obf-2026-oppsummering-2026-09", {
        no: "Les også: Når scenelyset slukkes – oppsummering OBF 2026",
        en: "Read also: When the stage lights go out – OBF 2026 summary",
      }),
      articleLink("obf-2026-dag-2-2026-09", {
        no: "Les også: Refleksjoner fra dag 2 på OBF 2026",
        en: "Read also: Reflections from day 2 at OBF 2026",
      }),
      articleLink("obf-2026-dag-1-2026-09", {
        no: "Les også: Refleksjoner fra dag 1 på OBF 2026",
        en: "Read also: Reflections from day 1 at OBF 2026",
      }),
      articleLink("obf-2025-big-shift-01", {
        no: "Les også: OBF 2025 – The Big Shift",
        en: "Read also: OBF 2025 – The Big Shift",
      }),
      articleLink("fra-strategi-til-gjennomforing-2026-09", {
        no: "Les også: Fra strategi til gjennomføring",
        en: "Read also: From strategy to execution",
      }),
      { href: "/consulting", label: { no: "Se consulting-tilbud", en: "See consulting offerings" } },
    ],
  },
  "fornoyd-kunde-lojal-kunde-2026-09": {
    slug: "fornoyd-kunde-lojal-kunde-2026-09",
    cluster: "kommersiell-salg",
    role: "secondary-support",
    ownedIntents: [
      "kundelojalitet",
      "kundeopplevelse",
      "tilfredshet vs lojalitet",
      "B2B kunderelasjon",
      "CRM og kundeopplevelse",
    ],
    coreSupportSlugs: [
      "crm-mer-enn-et-systemprosjekt-2026-09",
      "salgsledelse-i-praksis-2026-08",
      "obf-2026-oppsummering-2026-09",
    ],
    secondarySupportSlugs: ["de-beste-kommersielle-grepene-2026-09", "fra-data-til-beslutning-2026-09"],
    relevantVidere: [
      articleLink("crm-mer-enn-et-systemprosjekt-2026-09", {
        no: "Les også: CRM er mer enn et systemprosjekt",
        en: "Read also: CRM is more than a system project",
      }),
      articleLink("salgsledelse-i-praksis-2026-08", {
        no: "Les også: Salgsledelse i praksis",
        en: "Read also: Sales leadership in practice",
      }),
      articleLink("de-beste-kommersielle-grepene-2026-09", {
        no: "Les også: De beste kommersielle grepene",
        en: "Read also: The best commercial moves",
      }),
      articleLink("obf-2026-oppsummering-2026-09", {
        no: "Les også: Når scenelyset slukkes – oppsummering OBF 2026",
        en: "Read also: When the stage lights go out – OBF 2026 summary",
      }),
      articleLink("fra-data-til-beslutning-2026-09", {
        no: "Les også: Fra data til beslutning",
        en: "Read also: From data to decision",
      }),
      { href: "/consulting", label: { no: "Se consulting-tilbud", en: "See consulting offerings" } },
      { href: "/resultater", label: { no: "Se resultater", en: "See results" } },
      { href: "/erfaring", label: { no: "Se erfaring", en: "See experience" } },
    ],
  },
  "de-beste-kommersielle-grepene-2026-09": {
    slug: "de-beste-kommersielle-grepene-2026-09",
    cluster: "kommersiell-salg",
    role: "secondary-support",
    ownedIntents: [
      "salgsutvikling coaching",
      "proaktiv kundeutvikling",
      "feltcoaching salg",
      "AI salgstrening",
      "kommersiell transformasjon",
    ],
    coreSupportSlugs: ["salgsledelse-i-praksis-2026-08"],
    secondarySupportSlugs: ["predictive-sales-coach-01", "fornoyd-kunde-lojal-kunde-2026-09"],
    relevantVidere: [
      articleLink("salgsledelse-i-praksis-2026-08", {
        no: "Les også: Salgsledelse i praksis",
        en: "Read also: Sales leadership in practice",
      }),
      articleLink("fornoyd-kunde-lojal-kunde-2026-09", {
        no: "Les også: En fornøyd kunde er ikke nødvendigvis en lojal kunde",
        en: "Read also: A satisfied customer is not necessarily a loyal customer",
      }),
      { href: "https://pscv6-744893320985.europe-west2.run.app/", label: { no: "The Predictive Sales Coach (PSC)", en: "The Predictive Sales Coach (PSC)" } },
      { href: "/consulting", label: { no: "Se consulting-tilbud", en: "See consulting offerings" } },
    ],
  },
  "det-virksomheten-enna-ikke-ser-2026-09": {
    slug: "det-virksomheten-enna-ikke-ser-2026-09",
    cluster: "strategi-endring",
    role: "core-support",
    ownedIntents: [
      "svake signaler",
      "weak signals",
      "strategisk fremsyn",
      "organisatorisk oppmerksomhet",
      "tidlig læring",
      "KPI og blindsoner",
    ],
    coreSupportSlugs: [
      "nar-organisasjonen-egentlig-laert-2026-09",
      "fra-data-til-beslutning-2026-09",
      "fra-strategi-til-gjennomforing-2026-09",
    ],
    secondarySupportSlugs: ["salgsledelse-i-praksis-2026-08", "crm-mer-enn-et-systemprosjekt-2026-09"],
    relevantVidere: [
      articleLink("nar-organisasjonen-egentlig-laert-2026-09", {
        no: "Når har organisasjonen egentlig lært?",
        en: "When has the organisation actually learned?",
      }),
      articleLink("fra-data-til-beslutning-2026-09", {
        no: "Fra data til beslutning",
        en: "From data to decision",
      }),
      articleLink("fra-strategi-til-gjennomforing-2026-09", {
        no: "Fra strategi til gjennomføring",
        en: "From strategy to execution",
      }),
      articleLink("salgsledelse-i-praksis-2026-08", {
        no: "Salgsledelse i praksis",
        en: "Sales leadership in practice",
      }),
      { href: "/control-tower", label: { no: "Control Tower – Decision & Execution Intelligence", en: "Control Tower – Decision & Execution Intelligence" } },
    ],
  },
  "nar-organisasjonen-egentlig-laert-2026-09": {
    slug: "nar-organisasjonen-egentlig-laert-2026-09",
    cluster: "strategi-endring",
    role: "core-support",
    ownedIntents: [
      "organisatorisk læring",
      "organizational learning",
      "lessons learned",
      "erfaring til praksis",
      "organisatorisk hukommelse",
      "exploration and exploitation",
    ],
    coreSupportSlugs: [
      "det-virksomheten-enna-ikke-ser-2026-09",
      "fra-strategi-til-gjennomforing-2026-09",
      "fra-data-til-beslutning-2026-09",
    ],
    secondarySupportSlugs: ["salgsledelse-i-praksis-2026-08", "psykologisk-trygghet-krav-2026-01"],
    relevantVidere: [
      articleLink("det-virksomheten-enna-ikke-ser-2026-09", {
        no: "Det virksomheten ennå ikke ser",
        en: "What the organisation has not yet seen",
      }),
      articleLink("fra-strategi-til-gjennomforing-2026-09", {
        no: "Fra strategi til gjennomføring",
        en: "From strategy to execution",
      }),
      articleLink("salgsledelse-i-praksis-2026-08", {
        no: "Salgsledelse i praksis",
        en: "Sales leadership in practice",
      }),
      articleLink("psykologisk-trygghet-krav-2026-01", {
        no: "Psykologisk trygghet er ikke fravær av krav",
        en: "Psychological safety is not the absence of demands",
      }),
      articleLink("forbedre-arbeidsmaten-tenke-pa-nytt-2026-10", {
        no: "Forbedre arbeidsmåten – eller tenke den på nytt?",
        en: "Improve the way we work – or rethink it?",
      }),
    ],
  },
  "forbedre-arbeidsmaten-tenke-pa-nytt-2026-10": {
    slug: "forbedre-arbeidsmaten-tenke-pa-nytt-2026-10",
    cluster: "strategi-endring",
    role: "core-support",
    ownedIntents: [
      "prosessforbedring",
      "prosessredesign",
      "automatisering vs redesign",
      "kontinuerlig forbedring",
      "augmentering",
      "arbeidsflyt",
      "riktig endringsgrad",
    ],
    coreSupportSlugs: [
      "fra-strategi-til-gjennomforing-2026-09",
      "nar-organisasjonen-egentlig-laert-2026-09",
      "ai-mottaker-endringsledelse-2026-08",
    ],
    secondarySupportSlugs: ["crm-mer-enn-et-systemprosjekt-2026-09", "gronne-exceltall-transformasjon-2026-05"],
    relevantVidere: [
      articleLink("fra-strategi-til-gjennomforing-2026-09", {
        no: "Fra strategi til gjennomføring",
        en: "From strategy to execution",
      }),
      articleLink("nar-organisasjonen-egentlig-laert-2026-09", {
        no: "Når har organisasjonen egentlig lært?",
        en: "When has the organisation actually learned?",
      }),
      articleLink("ai-mottaker-endringsledelse-2026-08", {
        no: "Det mest interessante med AI denne uken har egentlig ikke vært AI",
        en: "The most interesting thing about AI this week has not really been AI",
      }),
      { href: "/bilagsassistent", label: { no: "Se prosjektet: Bilagsassistent", en: "See project: Bilagsassistent" } },
      { href: "/consulting", label: { no: "Se consulting-tilbud", en: "See consulting offerings" } },
    ],
  },
  "ki-norge-klare-data-2026-10": {
    slug: "ki-norge-klare-data-2026-10",
    cluster: "crm-data",
    role: "secondary-support",
    ownedIntents: [
      "KI-klare data",
      "KI Norge Dialog",
      "dataforvaltning KI",
      "FAIR data",
      "metadata og kontekst",
    ],
    coreSupportSlugs: [
      "fra-data-til-beslutning-2026-09",
      "bedre-data-beslutninger-tech-frokost-2026-08",
    ],
    secondarySupportSlugs: ["data-kontekst-rag-01", "ai-governance-i-praksis-01"],
    relevantVidere: [
      articleLink("fra-data-til-beslutning-2026-09", {
        no: "Les også: Fra data til beslutning",
        en: "Read also: From data to decision",
      }),
      articleLink("data-kontekst-rag-01", {
        no: "Les også: Data, kontekst og RAG",
        en: "Read also: Data, context and RAG",
      }),
      articleLink("bedre-data-beslutninger-tech-frokost-2026-08", {
        no: "Les også: Bedre data. Bedre beslutninger.",
        en: "Read also: Better data. Better decisions.",
      }),
      articleLink("forbedre-arbeidsmaten-tenke-pa-nytt-2026-10", {
        no: "Les også: Forbedre arbeidsmåten – eller tenke den på nytt?",
        en: "Read also: Improve the way we work – or rethink it?",
      }),
      { href: "/ai-readiness-scan", label: { no: "Se prosjektet: AI Readiness Scan", en: "See project: AI Readiness Scan" } },
    ],
  },
  "nar-en-feil-blir-hele-historien-2026-09": {
    slug: "nar-en-feil-blir-hele-historien-2026-09",
    cluster: "ledelse-mennesker",
    role: "core-support",
    ownedIntents: [
      "syndebukk",
      "ansvar vs skyld",
      "prestasjonskultur",
      "lagbygging",
      "tilbakemeldinger",
      "teamutvikling",
    ],
    coreSupportSlugs: [
      "psykologisk-trygghet-krav-2026-01",
      "du-arver-laget-landslag-2026-07",
      "kjeft-psykologisk-trygghet-01",
    ],
    secondarySupportSlugs: ["trykk-prestasjon-kommersiell-ledelse-2026-05", "verdier-kultur-kommersiell-ledelse-2026-06"],
    relevantVidere: [
      articleLink("psykologisk-trygghet-krav-2026-01", {
        no: "Psykologisk trygghet er ikke fravær av krav",
        en: "Psychological safety is not the absence of demands",
      }),
      articleLink("du-arver-laget-landslag-2026-07", {
        no: "Du arver laget. Du eier utviklingen.",
        en: "You inherit the team. You own the development.",
      }),
      { href: "/consulting", label: { no: "Se consulting-tilbud", en: "See consulting offerings" } },
    ],
  },
  "nettside-lansering-2026-01": {
    slug: "nettside-lansering-2026-01",
    cluster: "ai-implementering",
    role: "core-support",
    ownedIntents: [
      "mariusottesen.no",
      "nettside lansering",
      "Cursor",
      "AI-assistert utvikling",
      "Marius Ottesen Consulting",
    ],
    coreSupportSlugs: [],
    relevantVidere: [
      {
        href: "/mariusottesen-nettside",
        label: { no: "Se prosjektet: mariusottesen.no", en: "See project: mariusottesen.no" },
      },
      { href: "/prosjekter", label: { no: "Se AI-prosjektporteføljen", en: "See the AI project portfolio" } },
    ],
  },
  "genai-foerste-reklamefilm-psc-2026-05": {
    slug: "genai-foerste-reklamefilm-psc-2026-05",
    cluster: "ai-implementering",
    role: "core-support",
    ownedIntents: ["GenAI video", "PSC promovideo", "salgstrening", "innholdsproduksjon"],
    coreSupportSlugs: [],
    relevantVidere: [
      { href: "/psc", label: { no: "Se prosjektet: The Predictive Sales Coach", en: "See project: The Predictive Sales Coach" } },
      articleLink("salgsledelse-i-praksis-2026-08", {
        no: "Les også: Salgsledelse i praksis",
        en: "Read also: Sales leadership in practice",
      }),
    ],
  },
  "ai-value-lab-01": {
    slug: "ai-value-lab-01",
    cluster: "ai-implementering",
    role: "core-support",
    ownedIntents: ["AI Value Lab Oslo", "praktisk AI", "SMB", "læringsinitiativ", "Show and Tell"],
    coreSupportSlugs: [
      "ai-value-lab-munch-kickoff-01",
      "ai-value-lab-share-tell-learn-2026-11",
      "ai-value-lab-smb-praksis-2026-06",
    ],
    secondarySupportSlugs: ["fra-pilot-til-skalering-01", "bi-genai-avslutning-master-2026-06"],
    relevantVidere: buildAiValueLabRelevantVidere("ai-value-lab-01"),
  },
  "ai-arkitektur-beslutningsstotte-01": {
    slug: "ai-arkitektur-beslutningsstotte-01",
    cluster: "ai-implementering",
    role: "core-support",
    ownedIntents: ["AI-arkitektur", "beslutningsstøtte", "kommersiell ledelse"],
    coreSupportSlugs: [],
    relevantVidere: [
      { href: "/ai-arkitektur-beslutningsstotte", label: { no: "Se prosjektet: AI-arkitektur for beslutningsstøtte", en: "See project: AI architecture for decision support" } },
      { href: "/control-tower", label: { no: "Se prosjektet: Control Tower", en: "See project: Control Tower" } },
    ],
  },
  "event-planner-fest-planlegging-2026-08": {
    slug: "event-planner-fest-planlegging-2026-08",
    cluster: "ai-implementering",
    role: "core-support",
    ownedIntents: ["Event Planner", "arrangementsplanlegging", "agentisk arbeidsflyt"],
    coreSupportSlugs: [],
    relevantVidere: [
      { href: "/event-planner", label: { no: "Se prosjektet: Event Planner", en: "See project: Event Planner" } },
      articleLink("fra-strategi-til-gjennomforing-2026-09", {
        no: "Les også: Fra strategi til gjennomføring",
        en: "Read also: From strategy to execution",
      }),
    ],
  },
  "bi-genai-avslutning-master-2026-06": {
    slug: "bi-genai-avslutning-master-2026-06",
    cluster: "ai-implementering",
    role: "core-support",
    ownedIntents: ["BI master", "strategisk AI-implementering", "Skøyenåsen tannklinikk"],
    coreSupportSlugs: ["ai-value-lab-munch-kickoff-01"],
    secondarySupportSlugs: ["ai-value-lab-01"],
    relevantVidere: [
      { href: "/strategisk-ai-implementering", label: { no: "Se prosjektet: Strategisk AI-implementering", en: "See project: Strategic AI implementation" } },
      { href: "/skoyenasen-tannklinikk", label: { no: "Se prosjektet: Skøyenåsen tannklinikk", en: "See project: Skøyenåsen dental clinic" } },
      articleLink("ai-needs-first-tannklinikk-case-01", {
        no: "Les også: De fleste starter feil med AI",
        en: "Read also: Most people start wrong with AI",
      }),
      { href: "/ai-value-lab-oslo", label: { no: "Se prosjektet: AI Value Lab Oslo", en: "See project: AI Value Lab Oslo" } },
    ],
  },
  "skalar-innovasjon-ideer-verdi-2026-10": {
    slug: "skalar-innovasjon-ideer-verdi-2026-10",
    cluster: "ai-implementering",
    role: "secondary-support",
    ownedIntents: [
      "innovasjon idé til verdi",
      "kommersialisering",
      "pilot til marked",
      "risikovilje innovasjon",
      "organisatorisk innovasjonskapasitet",
      "SMB kommersiell utvikling",
    ],
    coreSupportSlugs: [
      "econa-innovasjon-ideer-verdi-01",
      "fra-pilot-til-skalering-01",
      "hr-som-innovasjonsmotor-bjørvika-2026-08",
    ],
    secondarySupportSlugs: ["rocket-verdilekkasje-ai-kommersiell-2026-06", "praktisk-oppskrift-skalering-01"],
    relevantVidere: [
      articleLink("econa-innovasjon-ideer-verdi-01", {
        no: "Les også: Slik bygger du en organisasjon hvor idéer blir til verdi",
        en: "Read also: How to build an organisation where ideas become value",
      }),
      articleLink("fra-pilot-til-skalering-01", {
        no: "Les også: Fra pilot til skalering – hvorfor så mange AI-initiativer stopper",
        en: "Read also: From pilot to scale – why so many AI initiatives stall",
      }),
      articleLink("hr-som-innovasjonsmotor-bjørvika-2026-08", {
        no: "Les også: HR som innovasjonsmotor",
        en: "Read also: HR as an innovation engine",
      }),
      articleLink("rocket-verdilekkasje-ai-kommersiell-2026-06", {
        no: "Les også: Hvor lekker verdien i virksomheten din?",
        en: "Read also: Where is value leaking in your organisation?",
      }),
      { href: "/consulting", label: { no: "Se Consulting – kommersiell utvikling og praktisk KI", en: "See consulting – commercial development and practical AI" } },
      { href: "/ai-value-lab-oslo", label: { no: "Se AI Value Lab Oslo", en: "See AI Value Lab Oslo" } },
    ],
  },
  "econa-innovasjon-ideer-verdi-01": {
    slug: "econa-innovasjon-ideer-verdi-01",
    cluster: "strategi-endring",
    role: "secondary-support",
    ownedIntents: ["innovasjon", "idéer til verdi", "organisatorisk innovasjon", "Econa"],
    coreSupportSlugs: ["skalar-innovasjon-ideer-verdi-2026-10"],
    secondarySupportSlugs: ["hr-som-innovasjonsmotor-bjørvika-2026-08"],
    relevantVidere: [
      articleLink("skalar-innovasjon-ideer-verdi-2026-10", {
        no: "Les også: Hvorfor blir så mange gode ideer aldri til varig verdi?",
        en: "Read also: Why do so many good ideas never become lasting value?",
      }),
      articleLink("fra-pilot-til-skalering-01", {
        no: "Les også: Fra pilot til skalering",
        en: "Read also: From pilot to scale",
      }),
      { href: "/consulting", label: { no: "Se Consulting", en: "See consulting" } },
    ],
  },
};

export const CORNERSTONE_SLUGS: readonly string[] = Object.values(FAGINNLEGG_AUTHORITY)
  .filter((entry) => entry.role === "cornerstone")
  .map((entry) => entry.slug);

const CORNERSTONE_SLUG_SET = new Set<string>(CORNERSTONE_SLUGS);

export function isFaginnleggCornerstone(slug: string): boolean {
  return CORNERSTONE_SLUG_SET.has(slug);
}

export function getFaginnleggAuthorityEntry(slug: string): FaginnleggAuthorityEntry | undefined {
  return FAGINNLEGG_AUTHORITY[slug];
}

export function getFaginnleggRelevantVidereOverride(slug: string): RelevantVidereLink[] | undefined {
  const links = FAGINNLEGG_AUTHORITY[slug]?.relevantVidere;
  if (!links?.length) return undefined;
  return links.filter((link) => {
    if (!link.href.startsWith("/faginnlegg/")) return true;
    return link.href.slice("/faginnlegg/".length) !== slug;
  });
}

/** Anbefalte artikler per lesesti (slug-id). */
export const LESESTI_ARTICLE_IDS = {
  rekrutterere: [
    "salgsledelse-i-praksis-2026-08",
    "fra-strategi-til-gjennomforing-2026-09",
    "psykologisk-trygghet-krav-2026-01",
    "ai-needs-first-tannklinikk-case-01",
  ],
  ledereKommersielle: [
    "skalar-innovasjon-ideer-verdi-2026-10",
    "fra-strategi-til-gjennomforing-2026-09",
    "forbedre-arbeidsmaten-tenke-pa-nytt-2026-10",
    "salgsledelse-i-praksis-2026-08",
    "fra-data-til-beslutning-2026-09",
    "crm-mer-enn-et-systemprosjekt-2026-09",
    "control-tower-verdikjede-ledelse-2026-08",
  ],
  aiInteresserte: [
    "ai-needs-first-tannklinikk-case-01",
    "praktisk-oppskrift-skalering-01",
    "ai-governance-i-praksis-01",
    "crm-mer-enn-et-systemprosjekt-2026-09",
  ],
} as const;
