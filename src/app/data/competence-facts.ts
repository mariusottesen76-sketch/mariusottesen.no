import type { Lang } from "../LanguageContext";
import { getProfilData } from "./profil";
import { getDokumentasjonData } from "./dokumentasjon";

/** Kjernekompetanse som i godkjent cv.pdf (Kjernekompetanse-seksjon). */
export const CV_PDF_CORE_COMPETENCE: Record<Lang, string[]> = {
  no: [
    "Strategisk ledelse, drift, transformasjon og gjennomføring",
    "Endringsledelse og organisasjonsutvikling",
    "Salgsledelse, personalansvar og kommersiell vekst",
    "Rekruttering, coaching og teamutvikling",
    "Resultatansvar, budsjetter og lønnsomhet (P/L)",
    "Forretningsutvikling, innovasjon og nye tjenester",
    "KPI, CRM, dashboards samt prosess- og prestasjonsstyring",
    "AI, digitalisering, arbeidsflyt og beslutningsstøtte",
  ],
  en: [
    "Strategic leadership, operations, transformation and execution",
    "Change leadership and organisational development",
    "Sales leadership, people accountability and commercial growth",
    "Recruitment, coaching and team development",
    "Results accountability, budgets and profitability (P&L)",
    "Business development, innovation and new services",
    "KPIs, CRM, dashboards and process/performance management",
    "AI, digitalisation, workflow and decision support",
  ],
};

const NORMALIZE = (s: string) =>
  s
    .toLowerCase()
    .replace(/[/(]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

/** Slår sammen profil, CV-side og PDF-lister uten å duplisere overlappende tema. */
export function getMergedCoreCompetenceThemes(lang: Lang): string[] {
  const profile = getProfilData(lang).kompetanse;
  const cvWeb = getDokumentasjonData(lang).kompetanse;
  const pdf = CV_PDF_CORE_COMPETENCE[lang];
  const seen = new Set<string>();
  const out: string[] = [];

  for (const list of [profile, cvWeb, pdf]) {
    for (const item of list) {
      const key = NORMALIZE(item);
      if (seen.has(key)) continue;
      let overlaps = false;
      for (const existing of seen) {
        if (key.includes(existing) || existing.includes(key)) {
          overlaps = true;
          break;
        }
      }
      if (!overlaps) {
        seen.add(key);
        out.push(item);
      }
    }
  }
  return out;
}

export function formatMergedCoreCompetenceBlock(lang: Lang): string {
  const merged = getMergedCoreCompetenceThemes(lang);
  const profile = getProfilData(lang).kompetanse;
  const pdfOnly = CV_PDF_CORE_COMPETENCE[lang];

  const header =
    lang === "no"
      ? "Kjernekompetanse — samlet fra profil (/) og godkjent CV (profil lister kommersiell ledelse først; CV tilfører bl.a. drift, rekruttering, budsjetter, dashboards og forretningsutvikling):"
      : "Core competencies — combined from profile (/) and approved CV (profile prioritises commercial leadership; CV adds operations, recruitment, budgets, dashboards and business development):";

  const profileLine =
    lang === "no" ? `Profil (7 punkter): ${profile.join("; ")}` : `Profile (7 items): ${profile.join("; ")}`;

  const pdfLine =
    lang === "no"
      ? `CV PDF (8 punkter): ${pdfOnly.join("; ")}`
      : `CV PDF (8 items): ${pdfOnly.join("; ")}`;

  const combinedLine =
    lang === "no"
      ? `Samlet temaliste (uten duplikat): ${merged.join("; ")}`
      : `Combined themes (deduplicated): ${merged.join("; ")}`;

  const priority =
    lang === "no"
      ? "Prioritet ved brede spørsmål: kommersiell ledelse, strategi, salgsledelse, resultat- og personalansvar, gjennomføring; AI/digitalisering som komplement — ikke hele bildet."
      : "Broad questions: prioritise commercial leadership, strategy, sales leadership, results/people accountability, execution; AI/digital as complement — not the whole picture.";

  return [header, profileLine, pdfLine, combinedLine, priority].join("\n");
}