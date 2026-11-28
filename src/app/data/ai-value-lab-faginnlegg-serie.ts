import type { RelevantVidereLink } from "../lib/faginnlegg-relevant-videre";
import { faginnleggDetailPath } from "../lib/faginnlegg-types";

/** Fem faginnlegg i AI Value Lab-serien (kronologisk oppstart). */
export const AI_VALUE_LAB_FAGINNLEGG_SLUGS = [
  "ai-value-lab-01",
  "ai-value-lab-munch-kickoff-01",
  "ai-needs-first-tannklinikk-case-01",
  "ai-value-lab-smb-praksis-2026-06",
  "ai-value-lab-share-tell-learn-2026-11",
] as const;

export type AiValueLabFaginnleggSlug = (typeof AI_VALUE_LAB_FAGINNLEGG_SLUGS)[number];

export const AI_VALUE_LAB_PROJECT_LINK: RelevantVidereLink = {
  href: "/ai-value-lab-oslo",
  label: { no: "Se AI Value Lab Oslo", en: "See AI Value Lab Oslo" },
};

const SERIE_LABELS: Record<AiValueLabFaginnleggSlug, { no: string; en: string }> = {
  "ai-value-lab-01": {
    no: "Les også: Vi har startet noe jeg mener flere ledere burde gjøre",
    en: "Read also: We have started something I think more leaders should do",
  },
  "ai-value-lab-munch-kickoff-01": {
    no: "Les også: Kick off på Munch med AI Value Lab Oslo",
    en: "Read also: Kick off at Munch with AI Value Lab Oslo",
  },
  "ai-needs-first-tannklinikk-case-01": {
    no: "Les også: De fleste starter feil med AI – erfaringer fra et reelt case",
    en: "Read also: Most people start wrong with AI – lessons from a real case",
  },
  "ai-value-lab-smb-praksis-2026-06": {
    no: "Les også: AI skaper ikke verdi før hverdagen endres",
    en: "Read also: AI does not create value until everyday work changes",
  },
  "ai-value-lab-share-tell-learn-2026-11": {
    no: "Les også: AI Value Lab: Share, Tell & Learn",
    en: "Read also: AI Value Lab: Share, Tell & Learn",
  },
};

function serieArticleLink(slug: AiValueLabFaginnleggSlug): RelevantVidereLink {
  return { href: faginnleggDetailPath(slug), label: SERIE_LABELS[slug] };
}

/**
 * «Relevant videre» for AI Value Lab-faginnlegg: prosjekt + de fire øvrige i serien (+ valgfrie tillegg, deduplisert).
 * Ingen teknisk tak på antall lenker i UI — redaksjonell praksis har vært 1–2/2–4 i prosjektkatalog, ikke her.
 */
export function buildAiValueLabRelevantVidere(
  selfSlug: AiValueLabFaginnleggSlug,
  extraLinks: RelevantVidereLink[] = [],
): RelevantVidereLink[] {
  const seen = new Set<string>();
  const out: RelevantVidereLink[] = [];

  const push = (link: RelevantVidereLink) => {
    if (seen.has(link.href)) return;
    seen.add(link.href);
    out.push(link);
  };

  push(AI_VALUE_LAB_PROJECT_LINK);
  for (const slug of AI_VALUE_LAB_FAGINNLEGG_SLUGS) {
    if (slug === selfSlug) continue;
    push(serieArticleLink(slug));
  }
  for (const link of extraLinks) push(link);

  return out;
}