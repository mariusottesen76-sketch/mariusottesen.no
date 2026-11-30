import type { Lang } from "../../LanguageContext";

/** Tillatte temanøkler (ingen fri tekst) — utvider employer-fokus fra 08F. */
export const TOPIC_FOCUS_KEYS = [
  "education",
  "competence",
  "career",
  "results",
  "moc",
  "row",
  "ai_projects",
] as const;

export type TopicFocusKey = (typeof TOPIC_FOCUS_KEYS)[number];

const TOPIC_PATTERNS: { key: TopicFocusKey; pattern: RegExp }[] = [
  {
    key: "education",
    pattern:
      /\b(karakter\w*|grade\w*|gpa|studiepoeng|credit\w*|utdanning|education|masterkurs|siviløkonom|universitet|university|\bbi\b|exphil|fått\s+a\b|got\s+(an?\s+)?a\b)\b/i,
  },
  {
    key: "competence",
    pattern:
      /\b(kjernekompetanse\w*|core\s+competen\w*|kompetanse\w*|competenc\w*|hva\s+er\s+han\s+god)\b/i,
  },
  {
    key: "career",
    pattern:
      /\b(stilling\w*|roller|arbeidsgiver\w*|employer\w*|karriere|career|jobb\w*|ledererfaring|arbeidserfaring|work\s+experience|leadership\s+experience|personalansvar|people\s+management|erfaring\s+(som|fra|hos))\b/i,
  },
  { key: "results", pattern: /\b(resultat\w*|results?|salgsvekst|growth|nøkkeltall)\b/i },
  { key: "moc", pattern: /\b(moc\b|marius\s+ottesen\s+consulting|consulting\b)\b/i },
  { key: "row", pattern: /\b(row\s+solutions|rowsolutions)\b/i },
  {
    key: "ai_projects",
    pattern:
      /\b(ai-prosjekt\w*|praktisk\s+ai|ai\s+portefølje|control\s+tower|readiness\s+scan|ai-prosjektene)\b/i,
  },
];

const TOPIC_SWITCH_PREFIX = /^\s*(hva\s+med|what\s+about|how\s+about|og)\s+/i;

export function detectTopicKeyInText(text: string): TopicFocusKey | undefined {
  const trimmed = text.trim();
  if (!trimmed) return undefined;
  const segments = [trimmed];
  const afterSwitch = trimmed.replace(TOPIC_SWITCH_PREFIX, "").trim();
  if (afterSwitch && afterSwitch !== trimmed) segments.push(afterSwitch);
  for (const segment of segments) {
    for (const { key, pattern } of TOPIC_PATTERNS) {
      if (pattern.test(segment)) return key;
    }
  }
  return undefined;
}

/** Eksplisitt tema i spørsmålet som avviker fra klientkontekst — stopper arv av gammelt topicKey. */
export function explicitTopicOverridesClient(
  question: string,
  clientTopicKey?: TopicFocusKey
): TopicFocusKey | undefined {
  const detected = detectTopicKeyInText(question);
  if (!detected) return undefined;
  if (!clientTopicKey || detected !== clientTopicKey) return detected;
  return detected;
}

export function isExplicitTopicReset(question: string): boolean {
  if (/\b(kontakt|contact\s+form|pizza|været|weather|navigasjon|navigation)\b/i.test(question)) return true;
  return Boolean(detectTopicKeyInText(question));
}

/** Kort oppfølging uten nytt eksplisitt tema — stoler på topicKey fra klient. */
export function isTopicFollowUpQuestion(question: string, topicKey: TopicFocusKey): boolean {
  const q = question.trim();
  if (!q || q.length > 160) return false;
  const detected = detectTopicKeyInText(q);
  if (detected && detected !== topicKey) return false;

  const shortPronoun = /\b(han|hans|honom|his|he|det|den|der|there)\b/i.test(q);

  switch (topicKey) {
    case "education":
      return (
        shortPronoun ||
        /\b(fag|kurs|karakter|gpa|studiepoeng|a\b|b\b|grade|credit)\b/i.test(q) ||
        /^\s*(i\s+)?hvilke\s+fag/i.test(q)
      );
    case "competence":
      return shortPronoun || /\b(kompetanse|competenc|god\s+på|skilled)\b/i.test(q);
    case "career":
      return shortPronoun || /\b(når|hvor|hva\s+gjorde|stilling|rolle|periode)\b/i.test(q);
    case "results":
      return shortPronoun || /\b(resultat|oppnådde|tall|vekst)\b/i.test(q);
    case "moc":
      return shortPronoun || /\b(tilbyr|tjenester|consulting)\b/i.test(q);
    case "row":
      return shortPronoun || /\b(row|samarbeid|thomas)\b/i.test(q);
    case "ai_projects":
      return shortPronoun || /\b(ai|prosjekt|verktøy)\b/i.test(q);
    default:
      return false;
  }
}

export function inferTopicFocusFromQuestionAndSources(
  question: string,
  sourceIds: string[]
): TopicFocusKey | undefined {
  const explicit = detectTopicKeyInText(question);
  if (explicit) return explicit;
  const ids = sourceIds.join(" ").toLowerCase();
  const q = question.toLowerCase();
  if (/:cv:|career:/.test(ids) && /\b(fått|karakter|gpa|fag|studiepoeng|grade)/i.test(q)) return "education";
  if (/document:open-application/.test(ids) && /\b(verdi|value|motivasjon)\b/i.test(q)) return "competence";
  if (/:results:/.test(ids)) return "results";
  if (/row-solutions/.test(ids)) return "row";
  if (/:consulting:/.test(ids)) return "moc";
  if (/:projects:/.test(ids) && /\bai\b/i.test(q)) return "ai_projects";
  return undefined;
}

export function topicSessionHint(topicKey: TopicFocusKey, lang: Lang): string {
  const hints: Record<TopicFocusKey, Record<Lang, string>> = {
    education: {
      no: "Brukeren fortsetter om utdanning, karakterer eller studiepoeng (godkjent CV). Tol korte oppfølginger («hvilke fag», «fått A») i denne konteksten.",
      en: "The user continues about education, grades or credits (approved CV). Interpret short follow-ups in that context.",
    },
    competence: {
      no: "Brukeren fortsetter om kjernekompetanse (profil + CV).",
      en: "The user continues about core competencies (profile + CV).",
    },
    career: {
      no: "Brukeren fortsetter om arbeidserfaring og stillinger.",
      en: "The user continues about career and roles.",
    },
    results: {
      no: "Brukeren fortsetter om dokumenterte resultater.",
      en: "The user continues about documented results.",
    },
    moc: {
      no: "Brukeren fortsetter om Marius Ottesen Consulting.",
      en: "The user continues about Marius Ottesen Consulting.",
    },
    row: {
      no: "Brukeren fortsetter om Row Solutions.",
      en: "The user continues about Row Solutions.",
    },
    ai_projects: {
      no: "Brukeren fortsetter om AI-prosjekter på nettstedet.",
      en: "The user continues about AI projects on the site.",
    },
  };
  return hints[topicKey][lang];
}