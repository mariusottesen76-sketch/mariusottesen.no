/** Server-only assistant limits — tune via env where noted. */
export const ASSISTANT_LIMITS = {
  maxQuestionChars: 800,
  maxSources: 3,
  maxExcerptCharsTotal: 6_000,
  maxOutputTokens: 512,
  maxModelInputChars: 24_000,
  requestTimeoutMs: 25_000,
} as const;

/** 09B — klienthistorikk (kun når ASSISTANT_EXPERIMENT=09b på server). */
export const ASSISTANT_HISTORY_LIMITS = {
  maxTurnPairs: 4,
  maxMessages: 8,
  maxMessageChars: 2_000,
  maxTotalHistoryChars: 8_000,
} as const;

export type AssistantRuntimeConfig = {
  chatEnabled: boolean;
  apiKeyConfigured: boolean;
  model: string;
  /** Serverstyrt — ikke aktiverbar fra klient. */
  experiment09b?: boolean;
};

export function isAssistantExperiment09b(env: NodeJS.ProcessEnv = process.env): boolean {
  const flag = env.ASSISTANT_EXPERIMENT?.trim().toLowerCase();
  return flag === "09b" || flag === "09-claude-first";
}

export function getAssistantRuntimeConfig(env: NodeJS.ProcessEnv = process.env): AssistantRuntimeConfig {
  const chatEnabled = env.CHAT_ENABLED === "true";
  const apiKey = env.ANTHROPIC_API_KEY?.trim();
  const model =
    env.CHAT_MODEL?.trim() ||
    "claude-haiku-4-5-20251001";
  return {
    chatEnabled,
    apiKeyConfigured: Boolean(apiKey),
    model,
    experiment09b: isAssistantExperiment09b(env),
  };
}