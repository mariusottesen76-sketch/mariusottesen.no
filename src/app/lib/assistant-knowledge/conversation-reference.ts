import type { AssistantHistoryMessage } from "./assistant-types";
import type { AssistantClientContext, ConversationFocus, EmployerFocusKey } from "./conversation-context";
import {
  detectEmployerKeyInText,
  isFollowUpRequiringEmployerContext,
  resolveConversationFocus,
} from "./conversation-context";

/**
 * Ansettelseskjede for «før det?» (nyeste → eldre). MedDrop inngår ikke i automatisk «før det»-steg
 * fordi den overlapper med faste stillinger i dokumenterte fakta.
 */
export const CAREER_TIMELINE_CHAIN: EmployerFocusKey[] = [
  "moc",
  "franzefoss",
  "norengros",
  "nilfisk",
  "pelagia",
  "falck",
  "assessit",
  "mundipharma",
  "early",
];

export function isCareerTimelineFollowUpQuestion(question: string): boolean {
  return /\b(før\s+det|before\s+that|forrige\s+(stilling|jobb|rolle|arbeidsgiver)|previous\s+(job|role|employer|position)|og\s+før\s+det|what\s+before\s+that|hva\s+gjorde\s+han\s+før|what\s+did\s+he\s+do\s+before)\b/i.test(
    question.trim()
  );
}

export function isResultsAtEmployerFollowUp(question: string): boolean {
  return /\b(resultat\w*|oppnådde|oppnådd|vekst|achievement\w*|salgsvekst|\d+\s*%)\b/i.test(
    question
  );
}

export function isScopedCareerFollowUpQuestion(question: string): boolean {
  const q = question.trim();
  if (q.length > 220) return false;
  return (
    isCareerTimelineFollowUpQuestion(q) ||
    isResultsAtEmployerFollowUp(q) ||
    isFollowUpRequiringEmployerContext(q) ||
    /\b(og\s+før\s+det|der\b|there\b|den\s+perioden|that\s+period)\b/i.test(q)
  );
}

export function priorEmployerInTimeline(key: EmployerFocusKey): EmployerFocusKey | undefined {
  const idx = CAREER_TIMELINE_CHAIN.indexOf(key);
  if (idx < 0 || idx >= CAREER_TIMELINE_CHAIN.length - 1) return undefined;
  return CAREER_TIMELINE_CHAIN[idx + 1];
}

/** Siste dokumenterte arbeidsgiver i assistent-/brukersvar (nyeste melding først). */
export function inferEmployerFromHistory(
  history: AssistantHistoryMessage[]
): EmployerFocusKey | undefined {
  for (let i = history.length - 1; i >= 0; i--) {
    const msg = history[i];
    const key = detectEmployerKeyInText(msg.content);
    if (key && key !== "meddrop") return key;
  }
  return undefined;
}

/**
 * Claude-first: utvid fokus med historikk for korte oppfølginger uten eksplisitt arbeidsgivernavn.
 */
export function resolveConversationFocusWithHistory(
  question: string,
  client: AssistantClientContext | undefined,
  history: AssistantHistoryMessage[]
): ConversationFocus | undefined {
  const explicit = resolveConversationFocus(question, client);
  if (explicit?.employerKey) return explicit;

  const fromHistory = inferEmployerFromHistory(history);
  const active =
    (client?.employerKey as EmployerFocusKey | undefined) ??
    fromHistory;

  if (isCareerTimelineFollowUpQuestion(question)) {
    const anchor = active ?? detectEmployerKeyInText(question);
    if (anchor) {
      const prior = priorEmployerInTimeline(anchor);
      if (prior) {
        return {
          employerKey: prior,
          topicKey: explicit?.topicKey ?? "career",
        };
      }
    }
    return explicit;
  }

  if (active && (isFollowUpRequiringEmployerContext(question) || isResultsAtEmployerFollowUp(question))) {
    return {
      employerKey: active,
      topicKey: isResultsAtEmployerFollowUp(question) ? "results" : explicit?.topicKey ?? "career",
    };
  }

  if (active && isScopedCareerFollowUpQuestion(question) && !detectEmployerKeyInText(question)) {
    return {
      employerKey: active,
      topicKey: explicit?.topicKey ?? "career",
    };
  }

  return explicit ?? (active ? { employerKey: active } : undefined);
}

/** Efter svar: oppdater arbeidsgiverfokus fra svartekst når tydelig. */
export function refineFocusAfterAnswer(
  focus: ConversationFocus | undefined,
  answer: string,
  category: string
): ConversationFocus | undefined {
  if (category !== "ANSWER") return focus;
  const fromAnswer = detectEmployerKeyInText(answer);
  if (fromAnswer) {
    return {
      ...(focus ?? {}),
      employerKey: fromAnswer,
      topicKey: focus?.topicKey ?? "career",
    };
  }
  return focus;
}