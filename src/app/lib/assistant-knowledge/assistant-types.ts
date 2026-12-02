import type { Lang } from "../../LanguageContext";
import type { AssistantAnswerCategory } from "./answer-categories";

export type AssistantErrorCode =
  | "invalid_request"
  | "question_too_long"
  | "ai_disabled"
  | "ai_unconfigured"
  | "model_error"
  | "validation_failed"
  | "timeout"
  | "rate_limited";

export type AssistantConversationFocus = {
  employerKey?: string;
  /** Allowlist-tema for oppfølging (utdanning, kompetanse, …) — ingen samtalehistorikk. */
  topicKey?: string;
};

export type AssistantHistoryMessage = {
  role: "user" | "assistant";
  content: string;
};

export type AssistantRequestBody = {
  question: string;
  lang?: Lang;
  /** Valgfri, allowlist-validert samtalekontekst fra klient (ingen historikk). */
  context?: AssistantConversationFocus;
  /** Siste fullstendige Q/A-par — brukes kun når server ASSISTANT_EXPERIMENT=09b. */
  history?: AssistantHistoryMessage[];
};

export type AssistantResponseBody = {
  category: AssistantAnswerCategory;
  answer: string;
  lang: Lang;
  sourceIds: string[];
  urls: string[];
  errorCode?: AssistantErrorCode;
  /** Strukturert fokus for neste tur (allowlist — arbeidsgiver og/eller tema). */
  conversationFocus?: AssistantConversationFocus;
};

export type ModelReplyPayload = {
  category: AssistantAnswerCategory;
  answer: string;
  sourceIds: string[];
};

export type SourceContext = {
  sourceId: string;
  title: string;
  url: string;
  excerptText: string;
  suitableForFactualAnswer: boolean;
};