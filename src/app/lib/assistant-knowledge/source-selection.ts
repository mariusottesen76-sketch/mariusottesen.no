import type { Lang } from "../../LanguageContext";
import type { KnowledgeCategory } from "./types";
import { inferSelectionIntent, projectSlugMatches } from "./selection-intent";
import { isHiringQuestion, isValueCreationQuestion, isAuthorshipQuestion } from "./information-needs";
import { listKnowledgeManifestEntries } from "./manifest";
import { resolveSiteTabIntent } from "./site-tab-intent";

const STOP = new Set([
  "og",
  "i",
  "på",
  "for",
  "som",
  "det",
  "er",
  "en",
  "et",
  "the",
  "and",
  "for",
  "with",
  "what",
  "how",
  "who",
  "marius",
  "ottesen",
]);

const CATEGORY_KEYWORDS: Record<string, KnowledgeCategory[]> = {
  erfaring: ["experience", "cv"],
  experience: ["experience", "cv"],
  norengros: ["experience", "results", "cv"],
  franzefoss: ["experience", "results"],
  resultat: ["results", "experience"],
  results: ["results"],
  consulting: ["consulting"],
  moc: ["consulting"],
  kontakt: ["contact", "consulting"],
  kontakter: ["contact", "consulting"],
  contact: ["contact", "consulting"],
  cv: ["cv"],
  bok: ["book"],
  book: ["book", "book"],
  verdiskiftet: ["book"],
  faginnlegg: ["article", "hub"],
  innsikt: ["hub", "article"],
  insights: ["hub", "article"],
  article: ["article", "hub"],
  referanser: ["references"],
  anbefalinger: ["references"],
  prosjekt: ["project", "hub"],
  project: ["project", "hub"],
  rådgiv: ["consulting"],
  advisory: ["consulting"],
  workshop: ["consulting"],
  crm: ["consulting", "article"],
  utdanning: ["career", "cv", "experience"],
  education: ["career", "cv", "experience"],
  karakter: ["cv", "career"],
  karakterer: ["cv", "career"],
  grade: ["cv", "career"],
  grades: ["cv", "career"],
  gpa: ["cv", "career"],
  studiepoeng: ["cv", "career"],
  studiepoengene: ["cv", "career"],
  credits: ["cv", "career"],
  kjernekompetanse: ["profile", "cv"],
  kompetanse: ["profile", "cv"],
  masterkurs: ["cv", "career"],
  arbeidsgiver: ["career", "experience", "cv"],
  employer: ["career", "experience", "cv"],
  employers: ["career", "experience", "cv"],
  pelagia: ["career", "experience"],
  mundipharma: ["career", "experience", "cv"],
  falck: ["career", "experience"],
  assessit: ["career", "experience"],
  referanse: ["references"],
  references: ["references"],
  profil: ["profile"],
  profile: ["profile"],
  stilling: ["career", "cv", "profile"],
  roller: ["cv"],
  roles: ["cv"],
  kommersiell: ["profile", "consulting", "cv"],
  commercial: ["profile", "consulting", "cv"],
  prosjekter: ["project", "hub"],
  projects: ["project", "hub"],
  predictive: ["project"],
  sales: ["project", "consulting"],
  coach: ["project", "book"],
  flowsigan: ["project"],
  flowsignal: ["project"],
  bilags: ["project"],
  salgsflyt: ["project"],
  linkedin: ["contact", "profile"],
  kontaktskjema: ["contact"],
  proof: ["results", "profile"],
  points: ["results"],
  leadership: ["profile", "experience", "cv"],
  psc: ["project"],
  atvr: ["project"],
  row: ["project"],
  ai: ["project", "article", "results"],
  leder: ["profile", "experience", "cv"],
  personalansvar: ["profile", "cv", "experience"],
  rekrutt: ["cv", "profile", "contact"],
};

function tokenize(question: string): string[] {
  return question
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, " ")
    .split(/\s+/)
    .filter((t) => t.length >= 3 && !STOP.has(t));
}

export function selectRelevantSourceIds(
  question: string,
  lang: Lang,
  limit = 3
): string[] {
  const tokens = tokenize(question);
  const qLower = question.toLowerCase();
  const intent = inferSelectionIntent(question, lang);
  const siteTab = resolveSiteTabIntent(question, lang);
  const entries = listKnowledgeManifestEntries().filter((e) => e.lang === lang);

  const scored = entries
    .map((entry) => {
      let score = 0;
      const hay = `${entry.title} ${entry.description} ${entry.id}`.toLowerCase();
      for (const token of tokens) {
        if (hay.includes(token)) score += 3;
        const cats = CATEGORY_KEYWORDS[token];
        if (cats?.includes(entry.category)) score += 4;
      }
      if (intent.preferredCategories.includes(entry.category)) {
        score += 5;
      }
      if (entry.category === "career" && intent.preferredCategories.includes("career")) {
        score += 30;
      }
      if (entry.category === "open_application" && intent.preferredCategories.includes("open_application")) {
        score += 26;
      }
      if (entry.category === "career" && /\barbeidsgiver\w*|employers?\b/i.test(qLower)) {
        score += 45;
      }
      if (isAuthorshipQuestion(question)) {
        if (entry.category === "open_application") score -= 90;
        if (entry.id === `hub:articles:${lang}`) score += 45;
        if (entry.id === `book:${lang}`) score += 42;
      }
      if (entry.category === "open_application" && isValueCreationQuestion(question)) {
        score += 58;
      }
      if (entry.category === "open_application" && isHiringQuestion(question)) {
        score += 52;
      }
      if (
        entry.category === "open_application" &&
        /\b(lederroller).*\bpasser\b|\bpasser\b.*\blederroller\b/i.test(qLower)
      ) {
        score += 62;
      }
      if (entry.category === "project") {
        const slugRaw = entry.id.replace(/^project:/, "").replace(/:(no|en)$/, "");
        const slug = slugRaw.replace(/-/g, " ");
        for (const token of tokens) {
          if (slug.includes(token)) score += 6;
        }
        if (projectSlugMatches(slugRaw, intent.projectSlugHints)) {
          score += 22;
        }
      }
      if (intent.bookOrHub === "book" && entry.id.startsWith("book:")) {
        score += 20;
      }
      if (intent.bookOrHub === "hub:articles" && entry.id === `hub:articles:${lang}`) {
        score += 16;
      }
      if (intent.bookOrHub === "hub:projects" && entry.id === `hub:projects:${lang}`) {
        score += 16;
      }
      if (entry.id === `hub:articles:${lang}` && /\b(faginnlegg|articles?|artikkel)\b/i.test(qLower)) {
        score += 12;
      }
      if (entry.id === `hub:projects:${lang}` && /\b(prosjekter|projects|portefølje|portfolio)\b/i.test(qLower)) {
        score += 12;
      }
      if (siteTab && entry.id === siteTab.sourceId) {
        score += 48;
      }
      if (siteTab && (entry.category === "project" || entry.category === "article") && intent.projectSlugHints.length === 0) {
        if (siteTab.key !== "articles" && entry.category === "article") score -= 28;
        if (siteTab.key !== "projects" && entry.category === "project") score -= 28;
      }
      if (entry.id === `hub:articles:${lang}` && /\binnsikt\b/i.test(qLower)) {
        score += 24;
      }
      if (entry.id.startsWith("tab:")) {
        for (const hint of intent.tabHints) {
          if (entry.id.includes(`:${hint}:`)) score += 16;
        }
        if (entry.id.includes(":experience:") && /\b(erfaring|experience|franzefoss|norengros)\b/i.test(qLower)) {
          score += 16;
        }
        if (entry.id.includes(":results:") && /\bresultat\w*/i.test(qLower)) {
          score += 16;
        }
        if (entry.id.includes(":consulting:") && /\b(hjelpe|hjelper|bidra|bistå|virksomhet|bedrift|consulting)\b/i.test(qLower)) {
          score += 18;
        }
        if (entry.id.includes(":home:") && /\b(hvem\s+er|who\s+is|kommersiell\s+leder)\b/i.test(qLower)) {
          score += 12;
        }
        if (
          /\b(personalansvar|personal\s+ansvar|people\s+(management|leadership))\b/i.test(qLower) &&
          (entry.id.includes(":home:") || entry.id.includes(":cv:") || entry.id.includes(":experience:"))
        ) {
          score += 20;
        }
      }
      if (
        entry.category === "article" &&
        /\b(personalansvar|personal\s+ansvar|people\s+(management|leadership))\b/i.test(qLower)
      ) {
        score -= 18;
      }
      if (
        entry.category === "project" &&
        intent.tabHints.some((h) => h === "consulting" || h === "home" || h === "results") &&
        intent.projectSlugHints.length === 0 &&
        !/\b(prosjekter|projects|portefølje|portfolio|ai[-\s]?prosjekt)\b/i.test(qLower)
      ) {
        score -= 10;
      }
      if (
        entry.category === "article" &&
        intent.tabHints.length > 0 &&
        intent.bookOrHub !== "hub:articles"
      ) {
        score -= 6;
      }
      if (
        entry.category === "article" &&
        (isValueCreationQuestion(question) || isHiringQuestion(question)) &&
        !isAuthorshipQuestion(question)
      ) {
        score -= 30;
      }
      if (isValueCreationQuestion(question) && entry.id.startsWith("tab:")) {
        if (entry.id.includes(":home:") || entry.id.includes(":results:")) score += 22;
        else if (entry.id.includes(":consulting:") || entry.id.includes(":experience:")) score += 14;
      }
      if (isAuthorshipQuestion(question) && entry.id === `hub:articles:${lang}`) {
        score += 28;
      }
      if (
        isAuthorshipQuestion(question) &&
        /\bverdiskaping|verdiskiftet|value\s+creation\b/i.test(qLower) &&
        entry.id.startsWith("book:")
      ) {
        score += 22;
      }
      if (isHiringQuestion(question) && entry.id.startsWith("tab:")) {
        score += 12;
      }
      if (entry.category === "hub") score -= 2;
      if (entry.category === "legal") score -= 1;
      return { id: entry.id, score, category: entry.category };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || a.id.localeCompare(b.id));

  let ids = scored.slice(0, limit).map((s) => s.id);

  if (siteTab) {
    const rest = ids.filter((id) => id !== siteTab.sourceId);
    ids = [siteTab.sourceId, ...rest].slice(0, limit);
  }

  if (ids.length > 0) return ids;

  const fallbacks: Record<string, string> = {
    no: "tab:home:no",
    en: "tab:home:en",
  };
  if (/\b(kontakt\w*|contact\w*|dialog)\b/i.test(question)) {
    return [lang === "no" ? "tab:contact:no" : "tab:contact:en"];
  }
  if (/\b(consulting|moc|rådgiv)\b/i.test(question)) {
    return [lang === "no" ? "tab:consulting:no" : "tab:consulting:en"];
  }
  return [fallbacks[lang]];
}