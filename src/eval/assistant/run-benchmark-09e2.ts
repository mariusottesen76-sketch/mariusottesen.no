/**
 * 09E.2 utvidet benchmark. Ikke Sergius-holdout.
 *   BENCHMARK_09E2_LIVE=1 npx tsx src/eval/assistant/run-benchmark-09e2.ts
 *
 * Kjøreplanen fryses før kallene. Ingen kodeendring etter at live er startet.
 * Arkitekturene kjøres C, deretter B, deretter A, med pause mellom blokkene
 * slik at B og C ikke deler varm prompt-cache. A har et annet systemprefiks.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import type { AssistantArchitecture } from "../../app/lib/assistant-knowledge/assistant-architecture";
import { getAssistantRuntimeConfig } from "../../app/lib/assistant-knowledge/assistant-config";
import { runAssistantQuery } from "../../app/lib/assistant-knowledge/assistant-service";
import {
  callAnthropicModel,
  type ModelCallResult,
  type ModelTokenUsage,
} from "../../app/lib/assistant-knowledge/anthropic-caller";
import { estimateUsdFromUsage, HAIKU_45_PRICING } from "./benchmark-09e1-pricing";
import { BENCHMARK_09E2_THREADS, benchmark09e2UserTurns } from "./benchmark-09e2-scenarios";
import { heuristicScore } from "./benchmark-09e2-score";

const COST_CAP_USD = 5;
const MAX_MODEL_CALLS = 90;
/** Konservativt tak for neste kall, så vi stopper før et kall kan bryte budsjettet. */
const NEXT_CALL_RESERVE_USD = 0.15;
const CACHE_GAP_MS = 310_000;
const ARCHITECTURE_ORDER: AssistantArchitecture[] = ["c", "b", "a"];

type HistoryMessage = { role: "user" | "assistant"; content: string };

export type BenchmarkRecord = {
  runAt: string;
  architecture: AssistantArchitecture;
  threadId: string;
  threadCategory: string;
  turnIndex: number;
  question: string;
  lang: string;
  historyPairsSent: number;
  injectedHistory: boolean;
  route: "deterministic" | "model" | "pre_model_policy";
  category: string;
  answer: string;
  sourceIds: string[];
  urls: string[];
  errorCode?: string;
  modelInvoked: boolean;
  validationFailed: boolean;
  userPerceivedMs: number;
  modelLatencyMs: number | null;
  usage?: ModelTokenUsage;
  costUsd?: number;
  cachePhase: "cold" | "warm" | "mixed" | "none";
  heuristic: ReturnType<typeof heuristicScore>;
};

function loadLocalEnv(): void {
  const candidates = [
    join(process.cwd(), ".env.local"),
    join(process.cwd(), "..", ".env.local"),
    join(process.cwd(), "..", "marius-side", ".env.local"),
  ];
  for (const p of candidates) {
    if (!existsSync(p)) continue;
    const text = readFileSync(p, "utf8");
    for (const line of text.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eq = trimmed.indexOf("=");
      if (eq <= 0) continue;
      const key = trimmed.slice(0, eq).trim();
      const val = trimmed.slice(eq + 1).trim();
      if (!process.env[key]) process.env[key] = val;
    }
    return;
  }
}

function cachePhase(usage?: ModelTokenUsage): BenchmarkRecord["cachePhase"] {
  if (!usage) return "none";
  const created = usage.cache_creation_input_tokens ?? 0;
  const read = usage.cache_read_input_tokens ?? 0;
  if (created > 0 && read > 0) return "mixed";
  if (read > 0) return "warm";
  if (created > 0) return "cold";
  return "none";
}

function classifyRoute(modelInvoked: boolean, errorCode?: string, category?: string): BenchmarkRecord["route"] {
  if (!modelInvoked && (errorCode === "invalid_request" || category === "OFF_TOPIC" || category === "RESTRICTED")) {
    return "pre_model_policy";
  }
  return modelInvoked ? "model" : "deterministic";
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function runArchitecture(
  arch: AssistantArchitecture,
  state: { modelCalls: number; costUsd: number; stopped: string | null }
) {
  const records: BenchmarkRecord[] = [];
  const env = { ...process.env, ASSISTANT_ARCH: arch, CHAT_ENABLED: "true" };
  const model = process.env.CHAT_MODEL?.trim() || HAIKU_45_PRICING.modelId;

  for (const thread of BENCHMARK_09E2_THREADS) {
    const history: HistoryMessage[] = [];

    for (let turnIndex = 0; turnIndex < thread.turns.length; turnIndex++) {
      if (state.modelCalls >= MAX_MODEL_CALLS) {
        state.stopped = "call_cap";
        return records;
      }
      if (state.costUsd + NEXT_CALL_RESERVE_USD > COST_CAP_USD) {
        state.stopped = "budget_reserve";
        return records;
      }

      const turn = thread.turns[turnIndex];
      const historyForCall = turn.injectedHistory ? turn.injectedHistory : [...history];
      let modelInvoked = false;
      let validationFailed = false;
      let usage: ModelTokenUsage | undefined;
      let modelLatencyMs: number | null = null;
      const started = Date.now();

      const config = { ...getAssistantRuntimeConfig(env), architecture: arch, model };
      const callModel = async (input: {
        apiKey: string;
        model: string;
        system: import("../../app/lib/assistant-knowledge/anthropic-caller").AnthropicSystemInput;
        userMessage?: string;
        messages?: { role: "user" | "assistant"; content: string }[];
        maxOutputTokens?: number;
        signal?: AbortSignal;
      }): Promise<ModelCallResult> => {
        if (state.modelCalls >= MAX_MODEL_CALLS || state.costUsd + NEXT_CALL_RESERVE_USD > COST_CAP_USD) {
          state.stopped = state.modelCalls >= MAX_MODEL_CALLS ? "call_cap" : "budget_reserve";
          return { ok: false, code: "model_error", message: "Benchmark stopped before this call." };
        }
        modelInvoked = true;
        const modelStarted = Date.now();
        const result = await callAnthropicModel({
          apiKey: input.apiKey,
          model: input.model,
          system: input.system,
          userMessage: input.userMessage,
          messages: input.messages,
          maxOutputTokens: input.maxOutputTokens,
          signal: input.signal,
        });
        modelLatencyMs = Date.now() - modelStarted;
        if (result.ok && result.usage) {
          usage = result.usage;
          state.costUsd += estimateUsdFromUsage(result.usage);
          state.modelCalls += 1;
        } else if (result.ok) {
          state.modelCalls += 1;
        } else {
          state.modelCalls += 1;
        }
        if (!result.ok && result.code === "parse_error") validationFailed = true;
        return result;
      };

      const res = await runAssistantQuery(
        {
          question: turn.question,
          lang: turn.lang,
          history: arch === "a" && !turn.injectedHistory ? undefined : historyForCall,
        },
        { config, callModel }
      );

      if (res.errorCode === "validation_failed") validationFailed = true;
      const record: BenchmarkRecord = {
        runAt: new Date().toISOString(),
        architecture: arch,
        threadId: thread.id,
        threadCategory: thread.category,
        turnIndex,
        question: turn.question,
        lang: turn.lang,
        historyPairsSent: historyForCall.length / 2,
        injectedHistory: Boolean(turn.injectedHistory),
        route: classifyRoute(modelInvoked, res.errorCode, res.category),
        category: res.category,
        answer: res.answer,
        sourceIds: res.sourceIds,
        urls: res.urls,
        errorCode: res.errorCode,
        modelInvoked,
        validationFailed,
        userPerceivedMs: Date.now() - started,
        modelLatencyMs,
        usage,
        costUsd: usage ? estimateUsdFromUsage(usage) : undefined,
        cachePhase: cachePhase(usage),
        heuristic: heuristicScore({
          architecture: arch,
          threadId: thread.id,
          turnIndex,
          category: res.category,
          answer: res.answer,
          errorCode: res.errorCode,
          sourceIds: res.sourceIds,
        }),
      };
      records.push(record);
      console.log(
        `${arch} ${thread.id}#${turnIndex} route=${record.route} cat=${record.category} calls=${state.modelCalls} $${state.costUsd.toFixed(4)}`
      );

      if (!turn.injectedHistory && arch !== "a" && res.answer.trim()) {
        history.push({ role: "user", content: turn.question });
        history.push({ role: "assistant", content: res.answer });
      }

      if (state.stopped) return records;
    }
  }
  return records;
}

function summarize(records: BenchmarkRecord[]) {
  const summary: Record<string, unknown> = {};
  for (const arch of ARCHITECTURE_ORDER) {
    const list = records.filter((r) => r.architecture === arch);
    const model = list.filter((r) => r.modelInvoked);
    const cost = list.reduce((n, r) => n + (r.costUsd ?? 0), 0);
    const avg = (values: number[]) => values.reduce((a, b) => a + b, 0) / Math.max(1, values.length);
    summary[arch] = {
      userTurns: list.length,
      modelCalls: model.length,
      deterministic: list.filter((r) => r.route === "deterministic").length,
      preModel: list.filter((r) => r.route === "pre_model_policy").length,
      costUsd: cost,
      costPerUserTurn: cost / Math.max(1, list.length),
      costPerModelCall: cost / Math.max(1, model.length),
      avgUserPerceivedMs: avg(list.map((r) => r.userPerceivedMs)),
      avgModelLatencyMs: avg(model.map((r) => r.modelLatencyMs ?? 0)),
      cacheCold: model.filter((r) => r.cachePhase === "cold").length,
      cacheWarm: model.filter((r) => r.cachePhase === "warm").length,
      cacheMixed: model.filter((r) => r.cachePhase === "mixed").length,
      cacheReads: model.reduce((n, r) => n + (r.usage?.cache_read_input_tokens ?? 0), 0),
      cacheWrites: model.reduce((n, r) => n + (r.usage?.cache_creation_input_tokens ?? 0), 0),
      inputTokens: model.reduce((n, r) => n + (r.usage?.input_tokens ?? 0), 0),
      outputTokens: model.reduce((n, r) => n + (r.usage?.output_tokens ?? 0), 0),
      validationFailed: list.filter((r) => r.validationFailed).length,
    };
  }
  return summary;
}

function writeMarkdown(reportPath: string, payload: { records: BenchmarkRecord[]; summary: unknown; meta: unknown }) {
  const lines: string[] = [
    "# 09E.2 Live benchmark raw",
    "",
    "Dette settet er ikke Sergius sitt uavhengige holdout.",
    "",
    "## Meta",
    "```json",
    JSON.stringify(payload.meta, null, 2),
    "```",
    "",
    "## Summary",
    "```json",
    JSON.stringify(payload.summary, null, 2),
    "```",
    "",
    "## Records",
  ];
  for (const r of payload.records) {
    lines.push(
      `### ${r.architecture} · ${r.threadId} · turn ${r.turnIndex}`,
      `- **Question:** ${r.question}`,
      `- **Route:** ${r.route} (modelInvoked=${r.modelInvoked})`,
      `- **Category:** ${r.category}`,
      `- **Error:** ${r.errorCode ?? "—"}`,
      `- **Sources:** ${r.sourceIds.join(", ") || "—"}`,
      `- **User-perceived:** ${r.userPerceivedMs} ms`,
      `- **Model latency:** ${r.modelLatencyMs ?? "—"} ms`,
      `- **Cost:** ${r.costUsd != null ? `$${r.costUsd.toFixed(4)}` : "—"}`,
      `- **Cache:** ${r.cachePhase}`,
      `- **Usage:** ${r.usage ? JSON.stringify(r.usage) : "—"}`,
      `- **Flags:** ${r.heuristic.flags.join(", ") || "—"}`,
      "",
      r.answer || "—",
      ""
    );
  }
  writeFileSync(reportPath, lines.join("\n"), "utf8");
}

async function main() {
  const live = process.env.BENCHMARK_09E2_LIVE === "1";
  loadLocalEnv();
  process.env.CHAT_ENABLED = "true";
  const userTurns = benchmark09e2UserTurns();
  const meta = {
    label: "09E.2 extended benchmark",
    holdout: "not-sergius",
    branch: "experiment/09-claude-first",
    parentCommit: "bab829f",
    model: process.env.CHAT_MODEL || HAIKU_45_PRICING.modelId,
    pricing: HAIKU_45_PRICING,
    architectureOrder: ARCHITECTURE_ORDER,
    cacheGapMs: CACHE_GAP_MS,
    cacheIsolation: "5-minute pause between architecture blocks. B and C share the same cached system prefix, so they are not run inside the same cache window. Item-level A/B/C rotation was not used, because that would share the cache.",
    outputTokenLimit: { a: 512, b: 768, c: 768 },
    userTurns,
    maxUserTurnsIfAllCallModel: userTurns * 3,
    costCapUsd: COST_CAP_USD,
    maxModelCalls: MAX_MODEL_CALLS,
    nextCallReserveUsd: NEXT_CALL_RESERVE_USD,
    apiKeyConfigured: Boolean(process.env.ANTHROPIC_API_KEY?.trim()),
  };

  if (!live) {
    console.log(JSON.stringify(meta, null, 2));
    return;
  }
  if (!meta.apiKeyConfigured) {
    console.error("ANTHROPIC_API_KEY not available — aborting.");
    process.exit(1);
  }

  const state = { modelCalls: 0, costUsd: 0, stopped: null as string | null };
  const allRecords: BenchmarkRecord[] = [];
  for (let i = 0; i < ARCHITECTURE_ORDER.length; i++) {
    if (state.stopped) break;
    if (i > 0) {
      console.log(`Cache gap ${CACHE_GAP_MS} ms before ${ARCHITECTURE_ORDER[i]}`);
      await sleep(CACHE_GAP_MS);
    }
    const part = await runArchitecture(ARCHITECTURE_ORDER[i], state);
    allRecords.push(...part);
  }

  const summary = summarize(allRecords);
  const outDir = join(process.cwd(), "src/eval/assistant/09e2/reports");
  mkdirSync(outDir, { recursive: true });
  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  const jsonPath = join(outDir, `benchmark-09e2-${stamp}.json`);
  const mdPath = join(outDir, `benchmark-09e2-${stamp}.md`);
  const payload = {
    meta: { ...meta, actualModelCalls: state.modelCalls, totalCostUsd: state.costUsd, stopped: state.stopped },
    summary,
    records: allRecords,
  };
  writeFileSync(jsonPath, JSON.stringify(payload, null, 2), "utf8");
  writeMarkdown(mdPath, payload);
  console.log(JSON.stringify({ jsonPath, mdPath, modelCalls: state.modelCalls, costUsd: state.costUsd, stopped: state.stopped, summary }, null, 2));
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
