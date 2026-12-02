/** Server-only assistant limits — tune via env where noted. */
export const ASSISTANT_LIMITS = {
  maxQuestionChars: 800,
  maxSources: 3,
  maxExcerptCharsTotal: 6_000,
  maxOutputTokens: 512,
  /** 09D — B/C: litt høyere for lister (karriere, utdanning); A uendret. */
  claudeFirstMaxOutputTokens: 768,
  maxModelInputChars: 24_000,
  /** 09C — core KB + historikk + retrieval kan overstige Variant A-grensen. */
  experimentMaxModelInputChars: 110_000,
  requestTimeoutMs: 25_000,
} as const;

/** Minimum tokens Anthropic requires before prompt cache applies (Haiku 4.5 — dokumentasjon, ikke målt her). */
export const PROMPT_CACHE_MIN_TOKENS_HINT = 1024;

/** 09B — klienthistorikk (kun når ASSISTANT_EXPERIMENT=09b på server). */
export const ASSISTANT_HISTORY_LIMITS = {
  maxTurnPairs: 4,
  maxMessages: 8,
  maxMessageChars: 2_000,
  maxTotalHistoryChars: 8_000,
} as const;

import {
  resolveAssistantArchitecture,
  isClaudeFirstArchitecture,
  type AssistantArchitecture,
} from "./assistant-architecture";

export type { AssistantArchitecture };

export type AssistantRuntimeConfig = {
  chatEnabled: boolean;
  apiKeyConfigured: boolean;
  model: string;
  /** Serverstyrt — default a (produksjon). */
  architecture?: AssistantArchitecture;
  /** Avledet: true når architecture er b eller c (bakoverkompat. for tester). */
  experiment09b?: boolean;
};

export function isAssistantExperiment09b(env: NodeJS.ProcessEnv = process.env): boolean {
  return isClaudeFirstArchitecture(resolveAssistantArchitecture(env));
}

export function getAssistantRuntimeConfig(env: NodeJS.ProcessEnv = process.env): AssistantRuntimeConfig {
  const chatEnabled = env.CHAT_ENABLED === "true";
  const apiKey = env.ANTHROPIC_API_KEY?.trim();
  const model =
    env.CHAT_MODEL?.trim() ||
    "claude-haiku-4-5-20251001";
  const architecture = resolveAssistantArchitecture(env);
  return {
    chatEnabled,
    apiKeyConfigured: Boolean(apiKey),
    model,
    architecture,
    experiment09b: isClaudeFirstArchitecture(architecture),
  };
}