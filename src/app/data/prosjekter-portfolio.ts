import type { Lang } from "../LanguageContext";
import { controlTower } from "./prosjekter/control-tower";
import { aiTransformationValueRealization } from "./prosjekter/ai-transformation-value-realization";
import { aiDiscovery } from "./prosjekter/ai-discovery";
import { aiReadinessScan } from "./prosjekter/ai-readiness-scan";
import { flowSignal } from "./prosjekter/flowsignal";
import { predictiveSalesCoach, type ProsjektType } from "./prosjekter/predictive-sales-coach";
import { smbSalgsflytSjekken } from "./prosjekter/smb-salgsflyt-sjekken";
import { eventPlanner } from "./prosjekter/event-planner";
import { bilagsassistent } from "./prosjekter/bilagsassistent";
import { pscPromoVideo } from "./prosjekter/psc-promo-video";
import { prosjektoppgaveStrategiskImplementering } from "./prosjekter/prosjektoppgave-strategisk-implementering";
import { skoyenasenTannklinikk } from "./prosjekter/skoyenasen-tannklinikk";
import { aiAssistertInnsiktsagent } from "./prosjekter/ai-assistert-innsiktsagent";
import { aiAssistertInnsiktsOgInnholdsagent } from "./prosjekter/ai-assistert-innsikts-og-innholdsagent";
import { aiArkitekturBeslutningsstotte } from "./prosjekter/ai-arkitektur-beslutningsstotte";
import { aiValueLabOslo } from "./prosjekter/ai-value-lab-oslo";
import { aiFaginnleggHub } from "./prosjekter/ai-faginnlegg-hub";
import { mariusottesenNettside } from "./prosjekter/mariusottesen-nettside";
import { mariusDigitaleAiAssistent } from "./prosjekter/marius-digitale-ai-assistent";
import { rowSolutions } from "./prosjekter/row-solutions";
import { rowJulekalenderen2026 } from "./prosjekter/row-julekalenderen-2026";
import { aiLaget } from "./prosjekter/ai-laget";

/** Fremhevet øverst på /prosjekter — ikke gjengitt som fullt kort i kategorilisten. */
export const FEATURED_COMMERCIAL_PROJECT_ID = "row-solutions-2026";

export type ProsjektPortfolioEntry = {
  id: string;
  introSlug: string;
};

export type ProsjektPortfolioKategori = {
  anchorId: string;
  legacyAnchorIds?: string[];
  title: { no: string; en: string };
  /** Kort intro i hurtigoversikten øverst på siden. */
  overviewDescription?: { no: string; en: string };
  /** Kort intro over prosjektkortene i kategoriseksjonen. */
  listDescription: { no: string; en: string };
  /** Kort etikett i metadatarekken på prosjektkort. */
  metadataLabel: { no: string; en: string };
  projects: ProsjektPortfolioEntry[];
  /** Kun i «Kort oversikt» — ingen egen prosjektkortseksjon lenger ned. */
  hurtigoversiktOnly?: boolean;
};

/** Tidligere kategori-ankere → nåværende anchorId (for eksterne lenker). */
export const PROSJEKT_KATEGORI_LEGACY_ANCHORS: Record<string, string> = {
  "fag-og-samarbeid": "fag-samarbeid-og-formidling",
  "modell-og-arbeidsflyt": "modeller-og-arbeidsflyter",
};

/** Portefølje og hurtigoversikt — ved nytt prosjekt: oppdater kategorier her og `prosjekter.intro.punkt.*` i translations.ts. */
export const PROSJEKT_PORTFOLIO_KATEGORIER: ProsjektPortfolioKategori[] = [
  {
    anchorId: "strategiske-plattformer",
    title: { no: "Strategiske plattformer", en: "Strategic platforms" },
    overviewDescription: {
      no: "Lederorienterte plattformer for prioritering, transformasjon, operativ og kommersiell styring, beslutningsstøtte og gjennomføring.",
      en: "Leadership-oriented platforms for prioritisation, transformation, operational and commercial governance, decision support and execution.",
    },
    listDescription: {
      no: "Lederorienterte plattformer som viser hvordan AI, transformasjon, prioritering, operativ og kommersiell styring, beslutningsstøtte og praktisk gjennomføring kan kobles sammen.",
      en: "Leadership-oriented platforms showing how AI, transformation, prioritisation, operational and commercial governance, decision support and practical execution can be connected.",
    },
    metadataLabel: { no: "Strategisk plattform", en: "Strategic platform" },
    projects: [
      { id: "ai-transformation-value-realization", introSlug: "ai-transformation" },
      { id: "control-tower", introSlug: "control-tower" },
    ],
  },
  {
    anchorId: "apper-og-prototyper",
    title: { no: "Apper og verktøy", en: "Apps and tools" },
    overviewDescription: {
      no: "Funksjonelle AI-løsninger for salgstrening, teamutvikling, AI-beredskap, arrangementsplanlegging, bilagsflyt, operasjonell forbedring og kommersiell utvikling.",
      en: "Functional AI solutions for sales training, team development, AI readiness, event planning, voucher workflows, operational improvement and commercial development.",
    },
    listDescription: {
      no: "Funksjonelle og testbare løsninger som viser produktutvikling, brukerflyt og praktisk bruk av AI innen salg, teamutvikling, AI-beredskap, arrangementsplanlegging, bilagsflyt, drift og kommersiell forbedring.",
      en: "Functional, testable solutions showing product development, user flow and practical use of AI in sales, team development, AI readiness, event planning, voucher workflows, operations and commercial improvement.",
    },
    metadataLabel: { no: "App og verktøy", en: "App and tool" },
    projects: [
      { id: "marius-digitale-ai-assistent-2026", introSlug: "ai-assistent" },
      { id: "smb-salgsflyt-sjekken-2026", introSlug: "salgsflyt" },
      { id: "ai-readiness-scan-2026-06", introSlug: "readiness-scan" },
      { id: "ai-discovery-2026-11", introSlug: "ai-discovery" },
      { id: "predictive-sales-coach-2026", introSlug: "psc" },
      { id: "flowsignal-2026-05", introSlug: "flowsignal" },
      { id: "bilagsassistent-2026-09", introSlug: "bilagsassistent" },
      { id: "event-planner-2026-08", introSlug: "event-planner" },
    ],
  },
  {
    anchorId: "case-og-implementering",
    title: { no: "Case og implementering", en: "Case and implementation" },
    overviewDescription: {
      no: "Konkrete utviklings- og implementeringscase som viser hvordan strategi, teknologi og brukerbehov omsettes til praktiske løsninger.",
      en: "Concrete development and implementation cases showing how strategy, technology and user needs are translated into practical solutions.",
    },
    listDescription: {
      no: "Prosjekter som dokumenterer hvordan AI, digital utvikling og implementeringslogikk kan omsettes fra behov og metode til konkret anvendelse.",
      en: "Projects documenting how AI, digital development and implementation logic can be translated from needs and method into concrete application.",
    },
    metadataLabel: { no: "Case og implementering", en: "Case and implementation" },
    projects: [
      { id: "row-julekalenderen-2026", introSlug: "row-julekalender" },
      { id: "prosjektoppgave-strategisk-implementering-2026", introSlug: "strategisk" },
      { id: "skoyenasen-tannklinikk-2026", introSlug: "tannklinikk" },
      { id: "mariusottesen-no-2025", introSlug: "nettside" },
    ],
  },
  {
    anchorId: "modeller-og-arbeidsflyter",
    legacyAnchorIds: ["modell-og-arbeidsflyt"],
    title: { no: "Modeller og arbeidsflyter", en: "Models and workflows" },
    overviewDescription: {
      no: "Konsepter og arbeidsmodeller for å strukturere innsikt, støtte beslutninger og utvikle mer effektive arbeidsprosesser.",
      en: "Concepts and working models to structure insight, support decisions and develop more effective work processes.",
    },
    listDescription: {
      no: "Modeller og arbeidsflyter for beslutningsstøtte, kunnskapsarbeid, kommunikasjon, prioritering og neste beste handling.",
      en: "Models and workflows for decision support, knowledge work, communication, prioritisation and next best action.",
    },
    metadataLabel: { no: "Modell og arbeidsflyt", en: "Model and workflow" },
    projects: [
      { id: "ai-assistert-innsikts-og-opportunity-agent-2026", introSlug: "agent" },
      { id: "ai-assistert-innsikts-og-innholdsagent-2026", introSlug: "innhold" },
      { id: "ai-arkitektur-beslutningsstotte-2026", introSlug: "beslutning" },
    ],
  },
  {
    anchorId: "fag-samarbeid-og-formidling",
    legacyAnchorIds: ["fag-og-samarbeid"],
    title: { no: "Fag, samarbeid og formidling", en: "Knowledge, collaboration and communication" },
    overviewDescription: {
      no: "Faglige initiativer og formater for læring, samarbeid, formidling og praktisk deling av AI-erfaringer.",
      en: "Professional initiatives and formats for learning, collaboration, communication and practical sharing of AI experience.",
    },
    listDescription: {
      no: "Faglige initiativer og formater for læring, samarbeid, formidling og praktisk deling av AI-erfaringer.",
      en: "Professional initiatives and formats for learning, collaboration, communication and practical sharing of AI experience.",
    },
    metadataLabel: { no: "Faglig initiativ", en: "Professional initiative" },
    projects: [
      { id: "ai-value-lab-oslo-2026", introSlug: "value-lab" },
      { id: "ai-laget-2026", introSlug: "ai-laget" },
      { id: "psc-promo-video-moc-2026", introSlug: "psc-video" },
    ],
  },
  {
    anchorId: "kommersielle-initiativer",
    title: { no: "Kommersielle initiativer", en: "Commercial Initiatives" },
    overviewDescription: {
      no: "Kommersielle samarbeid og satsinger med utviklet strategi, tjenester, metoder, verktøy og digital tilstedeværelse.",
      en: "Commercial collaborations and initiatives with developed strategy, services, methods, tools and digital presence.",
    },
    listDescription: {
      no: "Kommersielle samarbeid og satsinger — se kort oversikt og utvalgt initiativ øverst.",
      en: "Commercial collaborations and initiatives — see quick overview and featured initiative at the top.",
    },
    metadataLabel: { no: "Kommersielt initiativ", en: "Commercial initiative" },
    projects: [],
    hurtigoversiktOnly: true,
  },
];

/** Flat redaksjonell rekkefølge — avledet fra kategoriporteføljen. */
export const PROSJEKT_PORTFOLIO_ORDER: string[] = PROSJEKT_PORTFOLIO_KATEGORIER.flatMap(
  (kategori) => kategori.projects.map((prosjekt) => prosjekt.id)
);

const legacyProsjekter: ProsjektType[] = [
  aiTransformationValueRealization,
  controlTower,
  predictiveSalesCoach,
  flowSignal,
  smbSalgsflytSjekken,
  aiReadinessScan,
  aiDiscovery,
  eventPlanner,
  bilagsassistent,
  pscPromoVideo,
  mariusottesenNettside,
  mariusDigitaleAiAssistent,
  rowSolutions,
  rowJulekalenderen2026,
  aiLaget,
  prosjektoppgaveStrategiskImplementering,
  skoyenasenTannklinikk,
  aiAssistertInnsiktsagent,
  aiAssistertInnsiktsOgInnholdsagent,
  aiArkitekturBeslutningsstotte,
  aiValueLabOslo,
  aiFaginnleggHub,
];

const legacyProsjektById = Object.fromEntries(legacyProsjekter.map((prosjekt) => [prosjekt.id, prosjekt])) as Record<
  string,
  ProsjektType
>;

export function getLegacyProsjektById(prosjektId: string): ProsjektType | undefined {
  return legacyProsjektById[prosjektId];
}

export function sortProsjekterByPortfolioOrder<T extends { id: string }>(projects: T[]): T[] {
  const order = new Map(PROSJEKT_PORTFOLIO_ORDER.map((id, index) => [id, index]));
  return [...projects].sort(
    (a, b) => (order.get(a.id) ?? PROSJEKT_PORTFOLIO_ORDER.length) - (order.get(b.id) ?? PROSJEKT_PORTFOLIO_ORDER.length)
  );
}

export type ProsjektHurtigLenke = ProsjektPortfolioEntry;

export type ProsjektHurtigKategori = {
  title: { no: string; en: string };
  description?: { no: string; en: string };
  anchorId: string;
  legacyAnchorIds?: string[];
  lenker: ProsjektHurtigLenke[];
};

export function getProsjektHurtigoversikt(_lang: Lang): ProsjektHurtigKategori[] {
  return PROSJEKT_PORTFOLIO_KATEGORIER.map((kategori) => {
    const lenker =
      kategori.anchorId === "kommersielle-initiativer"
        ? [{ id: FEATURED_COMMERCIAL_PROJECT_ID, introSlug: "row-solutions" as const }]
        : kategori.projects;
    return {
      title: kategori.title,
      description: kategori.overviewDescription,
      anchorId: kategori.anchorId,
      legacyAnchorIds: kategori.legacyAnchorIds,
      lenker,
    };
  });
}

export function getProsjektPortfolioKategoriMetadataLabel(kategori: ProsjektPortfolioKategori, lang: Lang): string {
  return kategori.metadataLabel[lang];
}

/** Løser hash til gyldig anker — støtter legacy kategori-ankere og prosjekt-ID-er. */
export function resolveProsjektPageHash(hash: string): string {
  if (!hash) return hash;
  if (PROSJEKT_KATEGORI_LEGACY_ANCHORS[hash]) return PROSJEKT_KATEGORI_LEGACY_ANCHORS[hash];
  for (const kategori of PROSJEKT_PORTFOLIO_KATEGORIER) {
    if (kategori.legacyAnchorIds?.includes(hash)) return kategori.anchorId;
  }
  return hash;
}
