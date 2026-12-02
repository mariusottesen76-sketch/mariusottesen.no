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
  | { ok: true; messages: AssistantHistoryMessage[]; droppedPairs?: number }
  | { ok: false; reason: string };

type HistoryPair = { user: AssistantHistoryMessage; assistant: AssistantHistoryMessage };

function parseHistoryEntry(item: unknown): AssistantHistoryMessage | null {
  if (!item || typeof item !== "object") return null;
  const role = (item as AssistantHistoryMessage).role;
  const contentRaw = (item as AssistantHistoryMessage).content;
  if (role !== "user" && role !== "assistant") return null;
  if (typeof contentRaw !== "string") return null;
  const content = normalizeContent(
    scrubSensitiveSnippets(contentRaw),
    ASSISTANT_HISTORY_LIMITS.maxMessageChars
  );
  if (!content || containsBlockedPattern(content)) return null;
  return { role, content };
}

function extractCompletePairs(raw: AssistantHistoryMessage[]): HistoryPair[] {
  const pairs: HistoryPair[] = [];
  for (let i = 0; i < raw.length; i++) {
    const current = raw[i];
    if (current.role !== "user") continue;
    const next = raw[i + 1];
    if (!next || next.role !== "assistant") continue;
    pairs.push({ user: current, assistant: next });
    i += 1;
  }
  return pairs;
}

function pairCharLength(pair: HistoryPair): number {
  return pair.user.content.length + pair.assistant.content.length;
}

function fitsTotalCharBudget(pairs: HistoryPair[]): boolean {
  const total = pairs.reduce((n, p) => n + pairCharLength(p), 0);
  return total <= ASSISTANT_HISTORY_LIMITS.maxTotalHistoryChars;
}

/**
 * Validerer klienthistorikk — brukes kun når server eksperiment (09B/C) er aktiv.
 * Returnerer kronologiske user/assistant-meldinger uten inkludert gjeldende spørsmål.
 * Lange tråder trimmes til siste fire komplette par; ugyldige par droppes isolert.
 */
export function sanitizeConversationHistory(raw: unknown): SanitizeHistoryResult {
  if (raw === undefined || raw === null) {
    return { ok: true, messages: [] };
  }
  if (!Array.isArray(raw)) {
    return { ok: false, reason: "history_not_array" };
  }

  const parsed: AssistantHistoryMessage[] = [];
  for (const item of raw) {
    const entry = parseHistoryEntry(item);
    if (entry) parsed.push(entry);
  }

  let pairs = extractCompletePairs(parsed);
  const initialPairCount = pairs.length;

  const maxPairs = ASSISTANT_HISTORY_LIMITS.maxTurnPairs;
  if (pairs.length > maxPairs) {
    pairs = pairs.slice(-maxPairs);
  }

  while (pairs.length > 0 && !fitsTotalCharBudget(pairs)) {
    pairs.shift();
  }

  const messages: AssistantHistoryMessage[] = [];
  for (const p of pairs) {
    messages.push(p.user, p.assistant);
  }

  const droppedPairs = Math.max(0, initialPairCount - pairs.length);

  return { ok: true, messages, ...(droppedPairs > 0 ? { droppedPairs } : {}) };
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