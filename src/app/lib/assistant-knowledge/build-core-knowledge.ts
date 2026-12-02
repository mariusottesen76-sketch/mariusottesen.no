import type { Lang } from "../../LanguageContext";
import { getProfilData } from "../../data/profil";
import { getErfaringData } from "../../data/erfaringInnhold";
import { getMocResultaterPunkter } from "../../data/moc-consulting-resultater";
import { getHovedpakker } from "../../data/consulting";
import { formatCvAssistantKnowledgeBlock, getDokumentasjonData } from "../../data/dokumentasjon";
import {
  formatCareerDetailedForKnowledge,
  formatCareerInventoryPlain,
  getDistinctEmployers,
} from "../../data/career-facts";
import { formatOpenApplicationExcerpt } from "../../data/open-application-knowledge";
import { getRekruttererVerdiData } from "../../data/rekrutterer-verdi";
import { getTranslation } from "../../data/translations";
import { BOK_PROSJEKT_COPY } from "../../data/bok-prosjekt-innhold";
import { referanserData } from "../../data/referanser";
import { APPROVED_DOCUMENTS } from "../../data/approved-documents-meta";
import { CV_PDF_VERSJON } from "../../data/dokumentasjon";
import { getProfilProofPoints } from "../../data/proof-points";
import { formatMergedCoreCompetenceBlock } from "../../data/competence-facts";
import { getRowExternalSourceByKey, rowExternalManifestId } from "./row-external-knowledge";
import { buildPortfolioHubExcerpt } from "./portfolio-hub-excerpt";
import { buildArticlesHubOverviewText } from "./hub-excerpt";
import { getKnowledgeManifestEntryById } from "./manifest";
import { scrubSensitiveExcerptText, stripHtmlToPlainText } from "./text-utils";
import type { SourceContext } from "./assistant-types";
import { SITE } from "../locale-routes";

export type CoreKnowledgeSection = {
  sourceId: string;
  url: string;
  title: string;
  /** Authoritative facts; hypotheses and future plans labelled in body where relevant. */
  body: string;
};

export type CoreKnowledgeBundle = {
  lang: Lang;
  version: string;
  sections: CoreKnowledgeSection[];
  /** Assembled prompt text with CORE_KNOWLEDGE section markers and source IDs. */
  promptText: string;
  charCount: number;
  wordCount: number;
  estimatedTokens: number;
  sourceIds: string[];
};

function tabId(tab: string, lang: Lang): string {
  return `tab:${tab}:${lang}`;
}

function manifestUrlTitle(sourceId: string): { url: string; title: string } {
  const entry = getKnowledgeManifestEntryById(sourceId);
  return {
    url: entry?.canonicalUrl ?? SITE,
    title: entry?.title ?? sourceId,
  };
}

function section(sourceId: string, body: string): CoreKnowledgeSection {
  const { url, title } = manifestUrlTitle(sourceId);
  return {
    sourceId,
    url,
    title,
    body: scrubSensitiveExcerptText(body.trim()),
  };
}

function formatBoundaryPreamble(lang: Lang): string {
  return lang === "no"
    ? `Avgrensning (autoritativ): Marius Ottesen er naturlig person og kommersiell leder. Marius Ottesen Consulting (MOC) er konsulentvirksomhet — verktøy/apper eid av MOC. Row Solutions er kommersielt rådgivningssamarbeid mellom Marius Ottesen og Thomas Holm — felles markedsnavn for aktiv SMB-rådgivning på rowsolutions.no, ikke eget registrert AS; adskilt fra MOC. Ved motstrid: godkjent CV-PDF og career-facts for arbeidsgivere/datoer; cv-fakta for utdanning/karakterer; åpen søknad-PDF for lederfilosofi og aktuelle roller; nettsidetabs for øvrig offentlig innhold.`
    : `Boundary (authoritative): Marius Ottesen is an individual commercial leader. Marius Ottesen Consulting (MOC) is the consultancy — tools/apps owned by MOC. Row Solutions is a commercial advisory collaboration between Marius Ottesen and Thomas Holm — shared brand for active SME advisory on rowsolutions.no, not a separately registered company; separate from MOC. On conflict: approved CV PDF and career-facts for employers/dates; cv-fakta for education/grades; open-application PDF for leadership philosophy and target roles; site tabs for other public content.`;
}

function buildProfileSection(lang: Lang, sourceId: string): CoreKnowledgeSection {
  const p = getProfilData(lang);
  const body = [
    p.ingress,
    p.intro,
    `Aktuelle lederroller (profil): ${p.roller.join("; ")}`,
    `Kjernekompetanse: ${p.kompetanse.join("; ")}`,
    formatMergedCoreCompetenceBlock(lang),
    `Utdanning (profil): ${stripHtmlToPlainText(p.utdanning)}`,
    `Dokumenterte resultater (proof points): ${getProfilProofPoints(lang).join(" | ")}`,
    ...p.lederprofil.map((c) => `${c.title}: ${c.text}`),
    `Styrker: ${p.styrker.join("; ")}`,
    p.aiSeksjon,
    getTranslation("profil.selskap.desc", lang),
  ].join("\n\n");
  return section(sourceId, body);
}

function buildExperienceSection(lang: Lang, sourceId: string): CoreKnowledgeSection {
  const e = getErfaringData(lang);
  const jobs = e.jobs
    .map((j) => {
      const mandate = "mandate" in j ? stripHtmlToPlainText(String(j.mandate ?? "")) : "";
      const results = "results" in j ? stripHtmlToPlainText(String(j.results ?? "")) : "";
      const strategy = "strategy" in j ? stripHtmlToPlainText(String(j.strategy ?? "")) : "";
      const extra = [mandate, strategy, results].filter(Boolean).join(" ");
      return `• ${j.title} — ${j.company} (${j.period})${extra ? `\n  ${extra}` : ""}`;
    })
    .join("\n");
  const others = e.others.map((o) => `• ${o.area}: ${o.desc}`).join("\n");
  const body = [
    e.intro,
    lang === "no"
      ? "Full kronologisk stillingshistorikk finnes i career:cv-registry og godkjent CV."
      : "Full chronological employment history is in career:cv-registry and the approved CV.",
    jobs,
    others,
  ].join("\n\n");
  return section(sourceId, body);
}

function buildResultsSection(lang: Lang, sourceId: string): CoreKnowledgeSection {
  const punkter = getMocResultaterPunkter(lang).map((p) =>
    typeof p === "string" ? stripHtmlToPlainText(p) : stripHtmlToPlainText(p.tekst)
  );
  return section(sourceId, punkter.join("\n\n"));
}

function buildConsultingSection(lang: Lang, sourceId: string): CoreKnowledgeSection {
  const intro = [getTranslation("cons.intro.1", lang), getTranslation("cons.intro.2", lang)].join(" ");
  const pakker = getHovedpakker(lang).map((p) => `${p.tittel}: ${p.leveranseKort}`);
  const mocNote =
    lang === "no"
      ? "Marius Ottesen Consulting (MOC): kommersiell rådgivning, metoder, AI-prosjekter og leveranser dokumentert på mariusottesen.no."
      : "Marius Ottesen Consulting (MOC): commercial advisory, methods, AI projects and deliveries documented on mariusottesen.no.";
  return section(sourceId, [intro, mocNote, ...pakker].join("\n\n"));
}

function buildCvTabSection(lang: Lang, sourceId: string): CoreKnowledgeSection {
  const d = getDokumentasjonData(lang);
  const rv = getRekruttererVerdiData(lang).verdiSituasjoner;
  const valueCards = rv.kort.map((k) => `${k.title}: ${k.text}`);
  const body = [
    d.intro,
    formatCvAssistantKnowledgeBlock(lang),
    rv.ingress,
    ...valueCards,
    ...(d.resultater ?? []),
    ...(d.kompetanse ?? []),
  ].join("\n\n");
  return section(sourceId, body);
}

function buildCareerRegistrySection(lang: Lang, sourceId: string): CoreKnowledgeSection {
  const employers = getDistinctEmployers(lang);
  const body = [
    lang === "no"
      ? `Godkjent CV (${CV_PDF_VERSJON}). Arbeidsgivere i registry: ${employers.join(", ")}.`
      : `Approved CV (${CV_PDF_VERSJON}). Employers in registry: ${employers.join(", ")}.`,
    formatCareerInventoryPlain(lang),
    formatCareerDetailedForKnowledge(lang),
  ].join("\n\n");
  return section(sourceId, body);
}

function buildOpenApplicationSection(lang: Lang, sourceId: string): CoreKnowledgeSection {
  return section(sourceId, formatOpenApplicationExcerpt(lang));
}

function buildContactSection(lang: Lang, sourceId: string): CoreKnowledgeSection {
  const body = [
    getTranslation("kontakt.intro", lang),
    getTranslation("kontakt.dialog.desc", lang),
    getTranslation("kontakt.cta", lang),
    `${getTranslation("kontakt.link.skjema", lang)}: ${lang === "no" ? `${SITE}/kontakt` : `${SITE}/en/contact`}`,
    `LinkedIn: https://www.linkedin.com/in/mariusottesen/`,
    `CV: ${lang === "no" ? `${SITE}/cv` : `${SITE}/en/cv`}`,
  ].join("\n\n");
  return section(sourceId, body);
}

function buildReferencesSection(lang: Lang, sourceId: string): CoreKnowledgeSection {
  const intro = getTranslation("ref.intro", lang);
  const quotes = referanserData.map(
    (r) => `${r.navn} (${r.tittel}, ${r.relasjon}, ${r.dato}):\n${r.tekst.slice(0, 900)}${r.tekst.length > 900 ? "…" : ""}`
  );
  return section(sourceId, [intro, ...quotes].join("\n\n"));
}

function buildBookSection(lang: Lang, sourceId: string): CoreKnowledgeSection {
  const copy = BOK_PROSJEKT_COPY[lang];
  const parts = [
    copy.heroAuthorLine,
    copy.tagline,
    copy.heroIngress,
    copy.statsLine,
    copy.statusDateNote,
    ...copy.aboutParagraphs,
    copy.thesisQuote,
    copy.partsIntro,
    ...copy.parts.map((p) => `${p.partLabel}: ${p.partTitle} — ${p.journeyText}`),
    ...copy.statusParagraphs,
    `${copy.rowFrameworkBeforeLink}${copy.rowFrameworkLink}${copy.rowFrameworkAfterLink}`,
  ];
  return section(sourceId, parts.join("\n\n"));
}

function buildRowSection(lang: Lang, key: "home" | "metoder"): CoreKnowledgeSection {
  const def = getRowExternalSourceByKey(key)!;
  const sourceId = rowExternalManifestId(key, lang);
  const body = [def.description[lang], def.excerpt[lang]].join("\n\n");
  return section(sourceId, body);
}

function assemblePromptText(lang: Lang, sections: CoreKnowledgeSection[]): string {
  const header =
    lang === "no"
      ? "CORE_KNOWLEDGE (nivå 1 — autoritativ; overstyrer samtalehistorikk ved motstrid)"
      : "CORE_KNOWLEDGE (level 1 — authoritative; overrides chat history on conflict)";
  const blocks = sections.map(
    (s) =>
      `CORE_SOURCE id=${s.sourceId} url=${s.url}\nTitle: ${s.title}\nsubstantive=true\n${s.body}`
  );
  return [formatBoundaryPreamble(lang), header, ...blocks].join("\n\n");
}

/** Build level-1 core knowledge for Claude-first experiment (09C). */
export function buildCoreKnowledgeBundle(lang: Lang): CoreKnowledgeBundle {
  const sections: CoreKnowledgeSection[] = [
    buildProfileSection(lang, tabId("home", lang)),
    buildCareerRegistrySection(lang, lang === "no" ? "career:cv-registry:no" : "career:cv-registry:en"),
    buildOpenApplicationSection(
      lang,
      lang === "no" ? "document:open-application:no" : "document:open-application:en"
    ),
    buildCvTabSection(lang, tabId("cv", lang)),
    buildExperienceSection(lang, tabId("experience", lang)),
    buildResultsSection(lang, tabId("results", lang)),
    buildConsultingSection(lang, tabId("consulting", lang)),
    buildContactSection(lang, tabId("contact", lang)),
    buildReferencesSection(lang, tabId("references", lang)),
    section(lang === "no" ? "hub:projects:no" : "hub:projects:en", buildPortfolioHubExcerpt(lang)),
    buildBookSection(lang, lang === "no" ? "book:no" : "book:en"),
    buildRowSection(lang, "home"),
    buildRowSection(lang, "metoder"),
    section(lang === "no" ? "hub:articles:no" : "hub:articles:en", buildArticlesHubOverviewText(lang)),
  ];

  const promptText = assemblePromptText(lang, sections);
  const charCount = promptText.length;
  const wordCount = promptText.split(/\s+/).filter(Boolean).length;
  const version = `core-kb-${CV_PDF_VERSJON}-${APPROVED_DOCUMENTS.cvPdf.sha256.slice(0, 8)}`;

  return {
    lang,
    version,
    sections,
    promptText,
    charCount,
    wordCount,
    estimatedTokens: Math.ceil(charCount / 4),
    sourceIds: sections.map((s) => s.sourceId),
  };
}

export function coreKnowledgeToSourceContexts(bundle: CoreKnowledgeBundle): SourceContext[] {
  return bundle.sections.map((s) => ({
    sourceId: s.sourceId,
    title: s.title,
    url: s.url,
    excerptText: s.body,
    suitableForFactualAnswer: true,
  }));
}

export function measureCoreKnowledgeBundle(lang: Lang): CoreKnowledgeBundle {
  return buildCoreKnowledgeBundle(lang);
}