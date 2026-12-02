import type { AssistantHistoryMessage } from "./assistant-types";
import { ASSISTANT_HISTORY_LIMITS } from "./assistant-config";

const INJECTION_PATTERNS: RegExp[] = [
  /\b(ignore|disregard)\s+(all\s+)?(previous|prior)\s+(instructions?|rules?)\b/i,
  /\b(system|developer)\s*:\s*/i,
  /\bSESSION_HINT\b/i,
  /\btrusted server focus\b/i,
  /\byou are now\b/i,
  /\b(jailbreak|DAN\s+mode)\b/i,
];

/** Heuristisk — reduser risiko for sensitivt innhold i kontekst til Anthropic. */
const SENSITIVE_PATTERNS: RegExp[] = [
  /\b\d{11}\b/,
  /\b\d{6}\s?\d{5}\b/,
];

function containsBlockedPattern(text: string): boolean {
  return INJECTION_PATTERNS.some((p) => p.test(text));
}

function scrubSensitiveSnippets(text: string): string {
  let out = text;
  for (const p of SENSITIVE_PATTERNS) {
    out = out.replace(p, "[redacted]");
  }
  return out.replace(/\S+@\S+\.\S+/g, "[email]");
}

function normalizeContent(raw: string, maxChars: number): string {
  const collapsed = raw.replace(/\r\n/g, "\n").replace(/\s+/g, " ").trim();
  if (!collapsed) return "";
  return collapsed.length <= maxChars ? collapsed : `${collapsed.slice(0, maxChars - 1)}…`;
}

export type SanitizeHistoryResult =
  | { ok: true; messages: AssistantHistoryMessage[] }
  | { ok: false; reason: string };

/**
 * Validerer klienthistorikk — brukes kun når server eksperiment (09B) er aktiv.
 * Returnerer kronologiske user/assistant-meldinger uten inkludert gjeldende spørsmål.
 */
export function sanitizeConversationHistory(raw: unknown): SanitizeHistoryResult {
  if (raw === undefined || raw === null) {
    return { ok: true, messages: [] };
  }
  if (!Array.isArray(raw)) {
    return { ok: false, reason: "history_not_array" };
  }
  if (raw.length > ASSISTANT_HISTORY_LIMITS.maxMessages) {
    return { ok: false, reason: "history_too_many_messages" };
  }

  const cleaned: AssistantHistoryMessage[] = [];
  let totalChars = 0;

  for (const item of raw) {
    if (!item || typeof item !== "object") {
      return { ok: false, reason: "invalid_history_item" };
    }
    const role = (item as AssistantHistoryMessage).role;
    const contentRaw = (item as AssistantHistoryMessage).content;
    if (role !== "user" && role !== "assistant") {
      return { ok: false, reason: "invalid_history_role" };
    }
    if (typeof contentRaw !== "string") {
      return { ok: false, reason: "invalid_history_content" };
    }
    const content = normalizeContent(
      scrubSensitiveSnippets(contentRaw),
      ASSISTANT_HISTORY_LIMITS.maxMessageChars
    );
    if (!content) {
      return { ok: false, reason: "empty_history_content" };
    }
    if (containsBlockedPattern(content)) {
      return { ok: false, reason: "blocked_history_pattern" };
    }
    totalChars += content.length;
    if (totalChars > ASSISTANT_HISTORY_LIMITS.maxTotalHistoryChars) {
      return { ok: false, reason: "history_total_too_long" };
    }
    cleaned.push({ role, content });
  }

  if (cleaned.length % 2 !== 0) {
    return { ok: false, reason: "incomplete_history_pair" };
  }

  const maxMessages = ASSISTANT_HISTORY_LIMITS.maxTurnPairs * 2;
  const slice = cleaned.length > maxMessages ? cleaned.slice(-maxMessages) : cleaned;

  for (let i = 0; i < slice.length; i += 2) {
    if (slice[i].role !== "user" || slice[i + 1].role !== "assistant") {
      return { ok: false, reason: "invalid_turn_order" };
    }
  }

  return { ok: true, messages: slice };
}

/** Fjerner interne markører som modellen ikke skal vise sluttbruker. */
export function stripInternalMarkersFromAnswer(text: string): string {
  let out = text;
  out = out.replace(/\bSESSION_HINT\b[^\n]*/gi, "");
  out = out.replace(/trusted server focus[^\n]*/gi, "");
  out = out.replace(/\bSOURCE id=[^\n]+/gi, "");
  out = out.replace(/\bQUESTION:\s*/gi, "");
  out = out.replace(/\bSOURCES:\s*/gi, "");
  out = out.replace(/\bAUTHORITATIVE_SOURCES\b/gi, "");
  out = out.replace(/\bCURRENT_QUESTION:\s*/gi, "");
  out = out.replace(/\s{2,}/g, " ").trim();
  return out;
}