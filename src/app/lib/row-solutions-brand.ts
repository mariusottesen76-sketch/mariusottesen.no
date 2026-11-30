/**
 * Row Solutions — merkevare og bildestier for porteføljeprosjektet.
 *
 * Oversikt (1:3 venstre seksjon på /prosjekter): row-solutions-prosjekt.png
 * Detalj (/row-solutions): row-solutions-detail-hero.jpg — horisontalt kampanjebanner.
 */
/** Offisiell live-nettside (Production). */
export const ROW_SOLUTIONS_LIVE_URL = "https://rowsolutions.no";

/** Publisert ROW adventskalender på rowsolutions.no. */
export const ROW_JULEKALENDER_LIVE_URL = "https://rowsolutions.no/julekalender";

export const ROW_SOLUTIONS_OVERVIEW_IMAGE = "/images/row-solutions-prosjekt.png?v=20260828";

export const ROW_SOLUTIONS_HERO_IMAGE = "/images/row-solutions-detail-hero.jpg?v=20261117";

const ROW_JULEKALENDER_IMAGE_VERSION = "20261202";

/** 1:3 — prosjektkort på /prosjekter. */
export const ROW_JULEKALENDER_OVERVIEW_IMAGE = `/images/row-julekalenderen-2026-detail-1x3.jpg?v=${ROW_JULEKALENDER_IMAGE_VERSION}`;

/** 3:1 — hero på detaljside. */
export const ROW_JULEKALENDER_HERO_IMAGE = `/images/row-julekalenderen-2026-overview-3x1.jpg?v=${ROW_JULEKALENDER_IMAGE_VERSION}`;

export const ROW_JULEKALENDER_IMAGE_ALT: { no: string; en: string } = {
  no: "ROW-julekalenderen 2026 med 24 luker, julenisse, reinsdyrslede, snølandskap og Row Solutions-logo.",
  en: "ROW Christmas Calendar 2026 with 24 doors, Santa Claus, reindeer sleigh, snowy landscape and Row Solutions logo.",
};

export const ROW_SOLUTIONS_PROSJEKT_IDS = new Set(["row-solutions-2026"]);

export function isRowSolutionsProsjekt(id: string): boolean {
  return ROW_SOLUTIONS_PROSJEKT_IDS.has(id);
}
