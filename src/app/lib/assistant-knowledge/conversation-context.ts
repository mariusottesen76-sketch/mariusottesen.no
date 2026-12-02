import type { Lang } from "../../LanguageContext";
import { getCareerPositions } from "../../data/career-facts";
import {
  detectTopicKeyInText,
  explicitTopicOverridesClient,
  isExplicitTopicReset,
  isTopicFollowUpQuestion,
  topicSessionHint,
  type TopicFocusKey,
  TOPIC_FOCUS_KEYS,
} from "./conversation-topic";

/** Allowlisted keys — must match career-facts employers. */
export const EMPLOYER_FOCUS_KEYS = [
  "moc",
  "meddrop",
  "franzefoss",
  "norengros",
  "nilfisk",
  "pelagia",
  "falck",
  "assessit",
  "mundipharma",
  "early",
] as const;

export type EmployerFocusKey = (typeof EMPLOYER_FOCUS_KEYS)[number];

export type AssistantClientContext = {
  employerKey?: string;
  topicKey?: string;
};

export type ConversationFocus = {
  employerKey?: EmployerFocusKey;
  topicKey?: TopicFocusKey;
};

const MAX_CLIENT_CONTEXT_JSON_CHARS = 160;

const EMPLOYER_PATTERNS: { key: EmployerFocusKey; pattern: RegExp }[] = [
  { key: "franzefoss", pattern: /\bfranzefoss\b/i },
  { key: "norengros", pattern: /\bnorengros|johs\.?\s*olsen\b/i },
  { key: "mundipharma", pattern: /\bmundipharma\b/i },
  { key: "nilfisk", pattern: /\bnilfisk\b/i },
  { key: "pelagia", pattern: /\bpelagia\b/i },
  { key: "falck", pattern: /\bfalck\s*nutec|falck\b/i },
  { key: "assessit", pattern: /\bassessit\b/i },
  { key: "meddrop", pattern: /\bmeddrop\b/i },
  { key: "moc", pattern: /\b(moc|marius\s+ottesen\s+consulting)\b/i },
  { key: "early", pattern: /\b(hydro\s+texaco|stibolt|vb tk|t\.\s*t\.\s*shop)\b/i },
];

export function detectEmployerKeyInText(text: string): EmployerFocusKey | undefined {
  let best: { key: EmployerFocusKey; index: number } | undefined;
  for (const { key, pattern } of EMPLOYER_PATTERNS) {
    const m = pattern.exec(text);
    if (m && m.index >= 0 && (!best || m.index > best.index)) {
      best = { key, index: m.index };
    }
  }
  return best?.key;
}

export function isEmployerSwitchPhrase(question: string): boolean {
  return /\b(hva\s+med|what\s+about|og\s+i|og\s+hos|how\s+about)\b/i.test(question.trim());
}

export function isFollowUpRequiringEmployerContext(question: string): boolean {
  const q = question.trim();
  if (detectEmployerKeyInText(q)) return false;
  const pronoun =
    /\b(han|der|det|there|his|den|dette|denne\s+stillingen|that\s+role|that\s+job)\b/i.test(q) ||
    /^(hvor\s+mange|hva\s+oppnådde|hvilke\s+resultater|når\s+jobbet|hvilken\s+rolle|what\s+did\s+he|how\s+many)\b/i.test(
      q
    ) ||
    /\b(personalansvar|people\s+management|teamstørrelse|team\s+size|ansatte)\b/i.test(q);
  return pronoun && q.length < 220;
}

export function isConversationTopicReset(question: string): boolean {
  return (
    /\b(kontakt\w*|contact\s+form|pizza|været|weather|navigasjon|navigation)\b/i.test(question) &&
    !detectEmployerKeyInText(question) &&
    !detectTopicKeyInText(question)
  );
}

export function sanitizeClientContext(raw: unknown): AssistantClientContext | undefined {
  if (!raw || typeof raw !== "object") return undefined;
  const obj = raw as AssistantClientContext;
  const out: AssistantClientContext = {};

  if ("employerKey" in obj) {
    const trimmed = String(obj.employerKey ?? "").trim().slice(0, 32);
    if (trimmed && EMPLOYER_FOCUS_KEYS.includes(trimmed as EmployerFocusKey)) {
      out.employerKey = trimmed;
    }
  }

  if ("topicKey" in obj) {
    const trimmed = String(obj.topicKey ?? "").trim().slice(0, 24);
    if (trimmed && TOPIC_FOCUS_KEYS.includes(trimmed as TopicFocusKey)) {
      out.topicKey = trimmed;
    }
  }

  if (!out.employerKey && !out.topicKey) return undefined;
  const blob = JSON.stringify(out);
  if (blob.length > MAX_CLIENT_CONTEXT_JSON_CHARS) return undefined;
  return out;
}

export function resolveConversationFocus(
  question: string,
  client?: AssistantClientContext
): ConversationFocus | undefined {
  if (isConversationTopicReset(question)) return undefined;

  const explicitEmployer = detectEmployerKeyInText(question);
  const clientTopic = client?.topicKey as TopicFocusKey | undefined;
  const explicitTopic =
    explicitTopicOverridesClient(question, clientTopic) ?? detectTopicKeyInText(question);

  if (explicitEmployer && explicitTopic) {
    return { employerKey: explicitEmployer, topicKey: explicitTopic };
  }
  if (explicitEmployer) return { employerKey: explicitEmployer };
  if (explicitTopic) {
    const clientEmployerKey = client?.employerKey as EmployerFocusKey | undefined;
    if (
      clientEmployerKey &&
      EMPLOYER_FOCUS_KEYS.includes(clientEmployerKey) &&
      !explicitEmployer &&
      isFollowUpRequiringEmployerContext(question)
    ) {
      return { topicKey: explicitTopic, employerKey: clientEmployerKey };
    }
    return { topicKey: explicitTopic };
  }

  if (isEmployerSwitchPhrase(question)) {
    const switched = detectEmployerKeyInText(question.replace(/\b(hva\s+med|what\s+about|og\s+i|og\s+hos)\b/gi, ""));
    if (switched) return { employerKey: switched };
  }

  const clientEmployer = client?.employerKey;
  if (clientEmployer && EMPLOYER_FOCUS_KEYS.includes(clientEmployer as EmployerFocusKey)) {
    if (isFollowUpRequiringEmployerContext(question) || isEmployerSwitchPhrase(question)) {
      return { employerKey: clientEmployer as EmployerFocusKey };
    }
  }

  if (clientTopic && TOPIC_FOCUS_KEYS.includes(clientTopic)) {
    const topicKey = clientTopic as TopicFocusKey;
    if (
      !isConversationTopicReset(question) &&
      !isExplicitTopicReset(question) &&
      isTopicFollowUpQuestion(question, topicKey)
    ) {
      return {
        topicKey,
        ...(clientEmployer && EMPLOYER_FOCUS_KEYS.includes(clientEmployer as EmployerFocusKey)
          ? { employerKey: clientEmployer as EmployerFocusKey }
          : {}),
      };
    }
  }

  return undefined;
}

function positionMatchesKey(employer: string, key: EmployerFocusKey): boolean {
  const e = employer.toLowerCase();
  switch (key) {
    case "franzefoss":
      return e.includes("franzefoss");
    case "norengros":
      return e.includes("norengros");
    case "mundipharma":
      return e.includes("mundipharma");
    case "nilfisk":
      return e.includes("nilfisk");
    case "pelagia":
      return e.includes("pelagia");
    case "falck":
      return e.includes("falck");
    case "assessit":
      return e.includes("assessit");
    case "meddrop":
      return e.includes("meddrop");
    case "moc":
      return e.includes("consulting");
    case "early":
      return e.includes("hydro") || e.includes("stibolt") || e.includes("vbtk");
    default:
      return false;
  }
}

export function getCareerEntryForFocus(key: EmployerFocusKey, lang: Lang) {
  return getCareerPositions(lang).find((p) => positionMatchesKey(p.employer, key));
}

export function employerDisplayName(key: EmployerFocusKey, lang: Lang): string {
  const entry = getCareerEntryForFocus(key, lang);
  return entry?.employer ?? key;
}

/** Kun for kildevalg/modell — overskriver ikke fakta. */
export function augmentQuestionForRetrieval(
  question: string,
  focus: ConversationFocus | undefined,
  lang: Lang,
  maxChars: number
): string {
  if (!focus) return question;
  const parts: string[] = [question];
  if (focus.employerKey) {
    const name = employerDisplayName(focus.employerKey, lang);
    parts.push(lang === "no" ? `(Fokus arbeidsgiver: ${name})` : `(Employer focus: ${name})`);
  }
  if (focus.topicKey) {
    const topicHints: Record<TopicFocusKey, Record<Lang, string>> = {
      education: { no: "utdanning og karakterer", en: "education and grades" },
      competence: { no: "kjernekompetanse", en: "core competencies" },
      career: { no: "arbeidserfaring", en: "work experience" },
      results: { no: "resultater", en: "results" },
      moc: { no: "Marius Ottesen Consulting", en: "Marius Ottesen Consulting" },
      row: { no: "Row Solutions", en: "Row Solutions" },
      ai_projects: { no: "AI-prosjekter", en: "AI projects" },
    };
    parts.push(
      lang === "no"
        ? `(Kontekst: ${topicHints[focus.topicKey][lang]})`
        : `(Context: ${topicHints[focus.topicKey][lang]})`
    );
  }
  const hint = parts.join("\n");
  return hint.length <= maxChars ? hint : question;
}

export function sessionHintForModel(focus: ConversationFocus | undefined, lang: Lang): string | undefined {
  if (!focus) return undefined;
  const hints: string[] = [];
  if (focus.employerKey) {
    const name = employerDisplayName(focus.employerKey, lang);
    hints.push(
      lang === "no"
        ? `Brukeren fortsetter om arbeidsgiveren ${name}. Svar om denne sammenhengen dersom spørsmålet er kort eller bruker pronomen.`
        : `The user continues about employer ${name}. Answer in that context when the question is short or uses pronouns.`
    );
  }
  if (focus.topicKey) {
    hints.push(topicSessionHint(focus.topicKey, lang));
  }
  return hints.length ? hints.join(" ") : undefined;
}

export function conversationFocusToClient(focus: ConversationFocus): AssistantClientContext | undefined {
  if (!focus.employerKey && !focus.topicKey) return undefined;
  const out: AssistantClientContext = {};
  if (focus.employerKey) out.employerKey = focus.employerKey;
  if (focus.topicKey) out.topicKey = focus.topicKey;
  return out;
}