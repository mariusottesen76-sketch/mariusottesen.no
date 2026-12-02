import Anthropic from "@anthropic-ai/sdk";
import { ASSISTANT_LIMITS } from "./assistant-config";
import type { ModelReplyPayload } from "./assistant-types";

export type AnthropicTurnMessage = {
  role: "user" | "assistant";
  content: string;
};

export type CachedSystemTextBlock = {
  type: "text";
  text: string;
  cache_control?: { type: "ephemeral" };
};

export type AnthropicSystemInput = string | CachedSystemTextBlock[];

export type ModelCallParams = {
  apiKey: string;
  model: string;
  system: AnthropicSystemInput;
  /** Variant A: enkelt user-innhold. */
  userMessage?: string;
  /** 09B: kronologisk Messages API-historikk inkl. siste user-turn. */
  messages?: AnthropicTurnMessage[];
  maxOutputTokens?: number;
  signal?: AbortSignal;
};

export type ModelTokenUsage = {
  input_tokens: number;
  output_tokens: number;
  cache_creation_input_tokens?: number;
  cache_read_input_tokens?: number;
};

export type ModelCallResult =
  | { ok: true; payload: ModelReplyPayload; rawText: string; usage?: ModelTokenUsage }
  | { ok: false; code: "model_error" | "timeout" | "parse_error"; message: string };

function extractJsonObject(text: string): string | null {
  const trimmed = text.trim();
  if (trimmed.startsWith("{")) return trimmed;
  const match = trimmed.match(/\{[\s\S]*\}/);
  return match?.[0] ?? null;
}

export function parseModelJson(text: string): ModelReplyPayload | null {
  const json = extractJsonObject(text);
  if (!json) return null;
  try {
    const parsed = JSON.parse(json) as ModelReplyPayload;
    if (!parsed || typeof parsed.answer !== "string" || typeof parsed.category !== "string") {
      return null;
    }
    if (!Array.isArray(parsed.sourceIds)) parsed.sourceIds = [];
    return parsed;
  } catch {
    return null;
  }
}

export function anthropicSystemCharLength(system: AnthropicSystemInput): number {
  if (typeof system === "string") return system.length;
  return system.reduce((n, block) => n + (block.text?.length ?? 0), 0);
}

export async function callAnthropicModel(params: ModelCallParams): Promise<ModelCallResult> {
  const client = new Anthropic({ apiKey: params.apiKey });
  const messages =
    params.messages && params.messages.length > 0
      ? params.messages
      : params.userMessage
        ? [{ role: "user" as const, content: params.userMessage }]
        : null;
  if (!messages) {
    return { ok: false, code: "model_error", message: "Missing messages or userMessage." };
  }
  try {
    const response = await client.messages.create(
      {
        model: params.model,
        max_tokens: params.maxOutputTokens ?? ASSISTANT_LIMITS.maxOutputTokens,
        system: params.system,
        messages,
      },
      { signal: params.signal, timeout: ASSISTANT_LIMITS.requestTimeoutMs }
    );
    const part = response.content.find((c) => c.type === "text");
    const rawText = part && part.type === "text" ? part.text : "";
    const payload = parseModelJson(rawText);
    if (!payload) {
      return { ok: false, code: "parse_error", message: "Model response was not valid JSON." };
    }
    const usage: ModelTokenUsage | undefined = response.usage
      ? {
          input_tokens: response.usage.input_tokens ?? 0,
          output_tokens: response.usage.output_tokens ?? 0,
          cache_creation_input_tokens: response.usage.cache_creation_input_tokens ?? undefined,
          cache_read_input_tokens: response.usage.cache_read_input_tokens ?? undefined,
        }
      : undefined;
    return { ok: true, payload, rawText, usage };
  } catch (err: unknown) {
    if (err instanceof Error && err.name === "AbortError") {
      return { ok: false, code: "timeout", message: "Model request timed out." };
    }
    const message = err instanceof Error ? err.message : "Anthropic request failed";
    return { ok: false, code: "model_error", message: message.slice(0, 200) };
  }
}