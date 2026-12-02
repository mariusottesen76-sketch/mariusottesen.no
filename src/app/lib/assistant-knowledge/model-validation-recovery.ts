import type { Lang } from "../../LanguageContext";
import type { AssistantResponseBody } from "./assistant-types";

export type ValidationRecoveryReason =
  | "parse_error"
  | "empty_answer"
  | "answer_too_long"
  | "answer_without_sources"
  | "unknown_source_id"
  | "wrong_lang_source"
  | "insufficient_grounding"
  | "invalid_category"
  | "model_error"
  | "timeout";

export function logAssistantRecoveryEvent(meta: {
  phase: "parse_retry" | "validation_retry" | "validation_fallback" | "parse_fallback";
  reason: string;
  retried?: boolean;
  architecture?: string;
}): void {
  if (process.env.NODE_ENV === "test") return;
  console.info(
    JSON.stringify({
      assistant: "recovery",
      ...meta,
    })
  );
}

export function shouldRetryParseError(alreadyRetried: boolean): boolean {
  return !alreadyRetried;
}

/** Én modell-retry for valideringsfeil som ofte skyldes format eller kildevalg — ikke språk-/størrelsesfeil. */
export function shouldRetryValidationReason(reason: string): boolean {
  const retryable: ValidationRecoveryReason[] = [
    "answer_without_sources",
    "unknown_source_id",
    "invalid_category",
    "insufficient_grounding",
    "empty_answer",
  ];
  return retryable.includes(reason as ValidationRecoveryReason);
}

export function buildValidationRetryUserAppendix(
  reason: ValidationRecoveryReason,
  lang: Lang,
  allowedSourceIds: string[]
): string {
  const idsSample = allowedSourceIds.slice(0, 12).join(", ");
  const no = `Korriger forrige utkast (${reason}): returner KUN gyldig JSON. category ANSWER krever minst én sourceId fra tillatte kilder (CORE_KNOWLEDGE og ADDITIONAL_SOURCES). Tillatte id-er inkluderer bl.a.: ${idsSample}.`;
  const en = `Correct your previous draft (${reason}): return ONLY valid JSON. category ANSWER requires at least one sourceId from allowed sources (CORE_KNOWLEDGE and ADDITIONAL_SOURCES). Allowed ids include: ${idsSample}.`;
  return `\n\n${lang === "no" ? no : en}`;
}

const GRACEFUL_NOT_ON_SITE: Record<Lang, string> = {
  no: "Jeg fant ikke et fullstendig bekreftet svar akkurat nå. Prøv å omformulere spørsmålet, eller se CV, erfaring og kontakt på nettsiden.",
  en: "I could not produce a fully confirmed answer just now. Try rephrasing your question, or see CV, experience and contact on the site.",
};

/** Brukervennlig fallback uten tekniske feilkoder eller tomme svar. */
export function buildGracefulAssistantFallback(lang: Lang): AssistantResponseBody {
  return {
    category: "NOT_ON_SITE",
    answer: GRACEFUL_NOT_ON_SITE[lang],
    lang,
    sourceIds: [],
    urls: [],
  };
}