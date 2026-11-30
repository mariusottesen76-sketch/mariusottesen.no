import { aiGovernance } from "../data/innlegg/ai-governance";
import { crmMerEnnEtSystemprosjekt } from "../data/innlegg/crm-mer-enn-et-systemprosjekt";
import { fraStrategiTilGjennomforing } from "../data/innlegg/fra-strategi-til-gjennomforing";
import { fraDataTilBeslutning } from "../data/innlegg/fra-data-til-beslutning";
import { deBesteKommersielleGrepene } from "../data/innlegg/de-beste-kommersielle-grepene";
import { obf2026Dag1 } from "../data/innlegg/obf-2026-dag-1";
import { obf2026Dag2 } from "../data/innlegg/obf-2026-dag-2";
import { obf2026Oppsummering } from "../data/innlegg/obf-2026-oppsummering";
import { obf2026HumanEdge } from "../data/innlegg/obf-2026-human-edge";
import { salgsledelseIPraksis } from "../data/innlegg/salgsledelse-i-praksis";
import { tennisLedelse } from "../data/innlegg/tennis-ledelse";
import { fornoydKundeLojalKunde } from "../data/innlegg/fornoyd-kunde-lojal-kunde";
import { detVirksomhetenEnnaIkkeSer } from "../data/innlegg/det-virksomheten-enna-ikke-ser";
import { narOrganisasjonenEgentligLaert } from "../data/innlegg/nar-organisasjonen-egentlig-laert";
import { forbedreArbeidsmatenTenkePaNytt } from "../data/innlegg/forbedre-arbeidsmaten-tenke-pa-nytt";
import { narEnFeilBlirHeleHistorien } from "../data/innlegg/nar-en-feil-blir-hele-historien";
import { kiNorgeKlareData } from "../data/innlegg/ki-norge-klare-data";
import { skalarInnovasjonIdeerVerdi } from "../data/innlegg/skalar-innovasjon-ideer-verdi";
import { hvorMyeSalgVirksomhetenGlippAv } from "../data/innlegg/hvor-mye-salg-virksomheten-glipp-av";
import { femtiArSkrevetBok } from "../data/innlegg/femti-ar-skrevet-bok";
import { narAlleKanByggeFuse } from "../data/innlegg/nar-alle-kan-bygge-fuse";
import { rowJulekalenderen202611 } from "../data/innlegg/row-julekalenderen-2026-2026-11";
import { aiValueLabShareTellLearn202611 } from "../data/innlegg/ai-value-lab-share-tell-learn-2026-11";
import { hvaSierAiOmBedriftenDin } from "../data/innlegg/hva-sier-ai-om-bedriften-din";
import { enrichFaginnleggHasTags } from "./faginnlegg-innhold";
import type { FaginnleggInnlegg } from "./faginnlegg-types";

/** Samme kategorilogikk som Faginnlegg-siden. */
export const LEDELSE_KATEGORIER = new Set([
  "Strategi og virksomhetsutvikling",
  "Endring og gjennomføring",
  "Lederstil, kultur og team",
  "Kommersiell ledelse og salg",
]);

export const AI_KATEGORI = "AI / KI";

export const FAGINNLEGG_LEDELSE_ANKER = "strategisk-ledelse-transformasjon";
export const FAGINNLEGG_AI_ANKER = "ai-fremtidens-teknologiledelse";

export type { FaginnleggInnlegg } from "./faginnlegg-types";

export interface FaginnleggPost {
  id: string;
  kategori: string;
  dato: string;
}

function sortByDateDesc(a: FaginnleggInnlegg, b: FaginnleggInnlegg): number {
  return new Date(b.dato).getTime() - new Date(a.dato).getTime();
}

function normalizeFaginnlegg(innlegg: FaginnleggInnlegg): FaginnleggInnlegg {
  return enrichFaginnleggHasTags(innlegg);
}

export function getAlleFaginnlegg(): FaginnleggInnlegg[] {
  return (
    [
      rowJulekalenderen202611,
      aiValueLabShareTellLearn202611,
      hvaSierAiOmBedriftenDin,
      narAlleKanByggeFuse,
      femtiArSkrevetBok,
      hvorMyeSalgVirksomhetenGlippAv,
      skalarInnovasjonIdeerVerdi,
      kiNorgeKlareData,
      ...tennisLedelse,
      ...aiGovernance,
      fornoydKundeLojalKunde,
      forbedreArbeidsmatenTenkePaNytt,
      narOrganisasjonenEgentligLaert,
      narEnFeilBlirHeleHistorien,
      detVirksomhetenEnnaIkkeSer,
      obf2026Oppsummering,
      obf2026Dag2,
      obf2026Dag1,
      obf2026HumanEdge,
      deBesteKommersielleGrepene,
      fraDataTilBeslutning,
      salgsledelseIPraksis,
      crmMerEnnEtSystemprosjekt,
      fraStrategiTilGjennomforing,
    ] as FaginnleggInnlegg[]
  )
    .map(normalizeFaginnlegg)
    .sort(sortByDateDesc);
}

export function getAllFaginnleggSlugs(): string[] {
  return getAlleFaginnlegg().map((innlegg) => innlegg.id);
}

export function getFaginnleggBySlug(slug: string): FaginnleggInnlegg | undefined {
  const alle = getAlleFaginnlegg();
  const direct = alle.find((innlegg) => innlegg.id === slug);
  if (direct) return direct;
  try {
    const decoded = decodeURIComponent(slug);
    if (decoded !== slug) {
      return alle.find((innlegg) => innlegg.id === decoded);
    }
  } catch {
    /* invalid escape sequence — fall through */
  }
  return undefined;
}

export function erLedelseInnlegg(kategori: string): boolean {
  return LEDELSE_KATEGORIER.has(kategori);
}

export function erAiInnlegg(kategori: string): boolean {
  return kategori === AI_KATEGORI;
}

/** Dynamisk telling – oppdateres automatisk når innlegg legges til i datafilene. */
export function getFaginnleggTelling(): { ledelse: number; ai: number; totalt: number } {
  const alle = getAlleFaginnlegg();
  const ledelse = alle.filter((i) => erLedelseInnlegg(i.kategori)).length;
  const ai = alle.filter((i) => erAiInnlegg(i.kategori)).length;
  return { ledelse, ai, totalt: alle.length };
}
