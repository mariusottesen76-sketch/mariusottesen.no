import type { ModelTokenUsage } from "../../app/lib/assistant-knowledge/anthropic-caller";

/** Anthropic Haiku 4.5 — dokumentasjon des. 2025, USD per MTok. */
export const HAIKU_45_PRICING = {
  modelId: "claude-haiku-4-5-20251001",
  inputPerMTok: 1.0,
  outputPerMTok: 5.0,
  cacheWrite5mPerMTok: 1.25,
  cacheReadPerMTok: 0.1,
  /** Minimum cacheable prefix — Haiku 4.5. */
  minCacheableTokens: 4096,
} as const;

export function estimateUsdFromUsage(usage: ModelTokenUsage): number {
  const input = usage.input_tokens ?? 0;
  const output = usage.output_tokens ?? 0;
  const cacheWrite = usage.cache_creation_input_tokens ?? 0;
  const cacheRead = usage.cache_read_input_tokens ?? 0;
  const regularInput = Math.max(0, input - cacheWrite - cacheRead);
  const p = HAIKU_45_PRICING;
  return (
    (regularInput / 1_000_000) * p.inputPerMTok +
    (cacheWrite / 1_000_000) * p.cacheWrite5mPerMTok +
    (cacheRead / 1_000_000) * p.cacheReadPerMTok +
    (output / 1_000_000) * p.outputPerMTok
  );
}