import { Lang } from "../LanguageContext";
import { FaginnleggPost, erAiInnlegg, erLedelseInnlegg } from "../lib/faginnlegg-data";

export type FaginnleggSortMode = "nyeste" | "eldste" | "alfabetisk";

export type FaginnleggSubtema = {
  id: string;
  label: { no: string; en: string };
  /** Eksplisitt id-liste for AI; ledelse bruker kategori i stedet. */
  innleggIds?: string[];
  /** For ledelse: matcher `kategori` på innlegget. */
  ledelseKategori?: string;
};

export const FAGINNLEGG_SORT_OPTIONS: { value: FaginnleggSortMode; label: { no: string; en: string } }[] = [
  { value: "nyeste", label: { no: "Nyeste først", en: "Newest first" } },
  { value: "eldste", label: { no: "Eldste først", en: "Oldest first" } },
  { value: "alfabetisk", label: { no: "Alfabetisk (A–Å)", en: "Alphabetical (A–Z)" } },
];

/**
 * Ledelse-innlegg gruppert etter helhetlig tematikk (id-lister, ikke enkeltord).
 * Hvert innlegg ligger i nøyaktig ett subtema.
 */
export const LEDELSE_SUBTEMA: FaginnleggSubtema[] = [
  {
    id: "ledelse-kommersiell",
    label: { no: "Kommersiell og operasjonell ledelse", en: "Commercial and operational leadership" },
    innleggIds: [
      "row-julekalenderen-2026-2026-11",
      "hvor-mye-salg-virksomheten-glipp-av-2026-10",
      "fornoyd-kunde-lojal-kunde-2026-09",
      "de-beste-kommersielle-grepene-2026-09",
      "salgsledelse-i-praksis-2026-08",
      "crm-mer-enn-et-systemprosjekt-2026-09",
      "control-tower-verdikjede-ledelse-2026-08",
      "trykk-prestasjon-kommersiell-ledelse-2026-05",
      "verdier-kultur-kommersiell-ledelse-2026-06",
      "frastotende-salg-2026-01",
      "skalering-01",
      "alle-enige-ingen-gjor-noe-01",
      "econa-innovasjon-ideer-verdi-01",
      "hva-motiverer-kunnskapsarbeid-2026-01",
      "brains-not-included-01",
    ],
  },
  {
    id: "ledelse-kultur",
    label: { no: "Team, kultur og prestasjon", en: "Teams, culture and performance" },
    innleggIds: [
      "nar-en-feil-blir-hele-historien-2026-09",
      "psykologisk-trygghet-krav-2026-01",
      "du-arver-laget-landslag-2026-07",
      "kong-harald-startnummer-en-2026-08",
      "verdensklasse-bygges-sammen-cnn-2026-07",
      "vi-rodde-sammen-fotball-vm-2026-07",
      "kjeft-psykologisk-trygghet-01",
      "pappa-forst-trener-etterpa-2026-01",
      "attitude-2016-01",
      "kapasitet-maraton-01",
    ],
  },
  {
    id: "ledelse-endring",
    label: { no: "Transformasjon, endring og gjennomføring", en: "Transformation, change and execution" },
    innleggIds: [
      "forbedre-arbeidsmaten-tenke-pa-nytt-2026-10",
      "nar-organisasjonen-egentlig-laert-2026-09",
      "fra-strategi-til-gjennomforing-2026-09",
      "tillit-endring-gjennomforing-2025-01",
      "ai-mottaker-endringsledelse-2026-08",
      "hr-panel-innovasjonsmotor-bjørvika-2026-08",
      "hr-responsible-adoption-bjørvika-2026-08",
      "hr-som-innovasjonsmotor-bjørvika-2026-08",
      "gronne-exceltall-transformasjon-2026-05",
    ],
  },
  {
    id: "ledelse-strategi",
    label: { no: "Strategi og virksomhetsutvikling", en: "Strategy and business development" },
    innleggIds: [
      "femti-ar-skrevet-bok-2026-11",
      "det-virksomheten-enna-ikke-ser-2026-09",
      "obf-2026-oppsummering-2026-09",
      "obf-2026-dag-2-2026-09",
      "obf-2026-dag-1-2026-09",
      "obf-2026-human-edge-2026-09",
      "fra-data-til-beslutning-2026-09",
      "to-parallelle-spor-ledelse-ai-01",
      "tennis-01",
      "landet-rikt-01",
      "norge-virksomhet-01",
      "obf-klar-2025-01",
      "obf-2025-big-shift-01",
    ],
  },
  {
    id: "ledelse-karriere",
    label: { no: "Karriere, erfaring og nettverk", en: "Career, experience and network" },
    innleggIds: ["videre-franzefoss-2026-01", "visindi-rekruttering-2024-01"],
  },
];

/**
 * AI-innlegg gruppert etter hovedtema (tittel vektlegges ved flere temaer).
 * Møtedeltakelse, frokoster, samlinger og fagmiljø → ai-utdanning.
 */
export const AI_SUBTEMA: FaginnleggSubtema[] = [
  {
    id: "ai-grunnlag",
    label: { no: "Grunnlag og perspektiv", en: "Foundation and perspective" },
    innleggIds: [
      "hva-sier-ai-om-bedriften-din-2026-11",
      "nar-alle-kan-bygge-fuse-2026-11",
      "skalar-innovasjon-ideer-verdi-2026-10",
      "fdsa-grunnmur-digital-norway-arendalsuka-2026-08",
      "digital-norway-ai-maniac-arendalsuka-2026-08",
      "tangen-konkurransekraft-arendalsuka-2026-08",
      "alle-snakker-ai-01",
      "ai-foles-nytt-01",
      "ai-ikke-intelligent-01",
      "ai-debatten-hype-vs-frykt-01",
      "access-til-agents-01",
      "ki-norsk-virksomheter-01",
    ],
  },
  {
    id: "ai-arbeidsflyt",
    label: { no: "Arbeidsflyt, skalering og implementering", en: "Workflow, scaling and implementation" },
    innleggIds: [
      "ai-needs-first-tannklinikk-case-01",
      "praktisk-oppskrift-skalering-01",
      "fra-pilot-til-skalering-01",
      "fra-verktoy-til-system-01",
      "ai-ready-virksomhet-01",
      "ai-prosjekt-forretningsproblem-tegneserie-2026-05",
      "econa-ai-kundereise-arbeidsflyt-01",
    ],
  },
  {
    id: "ai-data-crm",
    label: { no: "Data, CRM og beslutningsstøtte", en: "Data, CRM and decision support" },
    innleggIds: [
      "ki-norge-klare-data-2026-10",
      "bedre-data-beslutninger-tech-frokost-2026-08",
      "data-kontekst-rag-01",
      "rag-innsikt-handling-01",
      "crm-genai-medspiller-knowit-2026-06",
      "ai-arkitektur-beslutningsstotte-01",
      "ai-dommekraft-bias-01",
      "ai-dommekraft-kontekst-01",
    ],
  },
  {
    id: "ai-agenter",
    label: { no: "Agenter og agentisk arbeid", en: "Agents and agentic work" },
    innleggIds: ["ai-agenter-hva-01", "ai-agenter-feil-01", "ai-agenter-praksis-01"],
  },
  {
    id: "ai-governance",
    label: { no: "Governance, etikk og kompetanse", en: "Governance, ethics and competence" },
    innleggIds: [
      "ai-governance-01",
      "ai-governance-i-praksis-01",
      "ai-etikk-norden-01",
      "ai-kompetanse-2030-01",
      "ai-gap-kompetanse-stokke-digi-2026-05",
      "april-ai-kompetanse-praksis-01",
    ],
  },
  {
    id: "ai-utdanning",
    label: { no: "Utdanning, strategi og fagmiljø", en: "Education, strategy and community" },
    innleggIds: [
      "tilskuere-ror-genai-master-bi-2026-06",
      "bi-master-oppstart-01",
      "strategi-ai-master-01",
      "bi-generative-ai-for-business-2026-01",
      "bi-genai-avslutning-master-2026-06",
      "ai-agent-007-master-bi-2026-06",
      "ai-learning-google-skills-01",
      "sopra-steria-produktutvikling-ai-2026-06",
      "rocket-verdilekkasje-ai-kommersiell-2026-06",
      "ai-kompetanse-tech-frokost-telenor-2026-05",
      "nova-frokost-ai-kjernekompetanse-2026-05",
      "iteam-operativ-modell-2026-01",
      "ai-tech-frokost-rebel-01",
      "nova-day-data-forst-01",
      "ai-value-lab-munch-kickoff-01",
    ],
  },
  {
    id: "ai-praksis",
    label: { no: "Praksis, lab og prosjekter", en: "Practice, lab and projects" },
    innleggIds: [
      "ai-value-lab-share-tell-learn-2026-11",
      "ai-needs-first-tannklinikk-case-01",
      "event-planner-fest-planlegging-2026-08",
      "ai-transformation-value-realization-strand-2026-07",
      "control-tower-operasjon-kommers-2026-07",
      "fire-egne-ai-apper-friksjon-prioritering-2026-06",
      "ai-value-lab-01",
      "ai-value-lab-smb-praksis-2026-06",
      "genai-foerste-reklamefilm-psc-2026-05",
      "predictive-sales-coach-01",
      "nettside-lansering-2026-01",
    ],
  },
];

type InnleggMedTittel = FaginnleggPost & {
  tittel: { no: string; en: string };
};

export function sorterFaginnlegg<T extends InnleggMedTittel>(innlegg: T[], mode: FaginnleggSortMode, lang: Lang): T[] {
  const kopi = [...innlegg];
  if (mode === "nyeste") {
    return kopi.sort((a, b) => new Date(b.dato).getTime() - new Date(a.dato).getTime());
  }
  if (mode === "eldste") {
    return kopi.sort((a, b) => new Date(a.dato).getTime() - new Date(b.dato).getTime());
  }
  return kopi.sort((a, b) => a.tittel[lang].localeCompare(b.tittel[lang], lang === "no" ? "nb" : "en", { sensitivity: "base" }));
}

export function grupperLedelseInnlegg<T extends InnleggMedTittel>(
  innlegg: T[]
): { subtema: FaginnleggSubtema; innlegg: T[] }[] {
  const ledelseInnlegg = innlegg.filter((item) => erLedelseInnlegg(item.kategori));
  const idTilInnlegg = new Map(ledelseInnlegg.map((item) => [item.id, item]));

  return LEDELSE_SUBTEMA.map((subtema) => ({
    subtema,
    innlegg: (subtema.innleggIds ?? [])
      .map((id) => idTilInnlegg.get(id))
      .filter((item): item is T => Boolean(item)),
  })).filter((gruppe) => gruppe.innlegg.length > 0);
}

export function grupperAiInnlegg<T extends InnleggMedTittel>(
  innlegg: T[]
): { subtema: FaginnleggSubtema; innlegg: T[] }[] {
  const aiInnlegg = innlegg.filter((item) => erAiInnlegg(item.kategori));
  const idTilInnlegg = new Map(aiInnlegg.map((item) => [item.id, item]));

  return AI_SUBTEMA.map((subtema) => ({
    subtema,
    innlegg: (subtema.innleggIds ?? [])
      .map((id) => idTilInnlegg.get(id))
      .filter((item): item is T => Boolean(item)),
  })).filter((gruppe) => gruppe.innlegg.length > 0);
}

export function tellMedSuffix(antall: number, lang: Lang): string {
  return lang === "no" ? ` (${antall} stk)` : ` (${antall})`;
}

export function sporOverskriftMedTelling(label: string, antall: number, lang: Lang): string {
  return `${label}${tellMedSuffix(antall, lang)}`;
}

export function subtemaOverskriftMedTelling(subtema: FaginnleggSubtema, antall: number, lang: Lang): string {
  return `${subtema.label[lang]}${tellMedSuffix(antall, lang)}`;
}

/** Validerer at alle AI-innlegg er mappet til et subtema (kun dev-hjelp). */
export function finnUmappedeAiInnlegg(innlegg: FaginnleggPost[]): string[] {
  const mappedeIds = new Set(AI_SUBTEMA.flatMap((s) => s.innleggIds ?? []));
  return innlegg.filter((item) => erAiInnlegg(item.kategori) && !mappedeIds.has(item.id)).map((item) => item.id);
}

/** Validerer at alle ledelse-innlegg er mappet til minst ett subtema (kun dev-hjelp). */
export function finnUmappedeLedelseInnlegg(innlegg: FaginnleggPost[]): string[] {
  const mappedeIds = new Set(LEDELSE_SUBTEMA.flatMap((s) => s.innleggIds ?? []));
  return innlegg
    .filter((item) => erLedelseInnlegg(item.kategori) && !mappedeIds.has(item.id))
    .map((item) => item.id);
}
