/**
 * 09F production readiness live verification.
 *   BENCHMARK_09F_LIVE=1 npx tsx src/eval/assistant/run-benchmark-09f.ts
 *
 * Variant C først; korte rollback-sjekker mot A til slutt. Maks 45 modellkall, USD 2,50.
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
import { BENCHMARK_09F_ROLLBACK_TURNS, BENCHMARK_09F_THREADS } from "./benchmark-09f-scenarios";
import { heuristicScore } from "./benchmark-09e2-score";

const COST_CAP_USD = 2.5;
const MAX_MODEL_CALLS = 45;
const NEXT_CALL_RESERVE_USD = 0.12;

type HistoryMessage = { role: "user" | "assistant"; content: string };

type BenchmarkRecord = {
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

async function runArchitecture(
  arch: AssistantArchitecture,
  state: { modelCalls: number; costUsd: number; stopped: string | null },
  threads: typeof BENCHMARK_09F_THREADS,
  labelPrefix: string
) {
  const records: BenchmarkRecord[] = [];
  const env = { ...process.env, ASSISTANT_ARCH: arch, CHAT_ENABLED: "true" };
  const model = process.env.CHAT_MODEL?.trim() || HAIKU_45_PRICING.modelId;

  for (const thread of threads) {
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
        state.modelCalls += 1;
        if (result.ok && result.usage) {
          usage = result.usage;
          state.costUsd += estimateUsdFromUsage(result.usage);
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
        threadId: `${labelPrefix}${thread.id}`,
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
        `${arch} ${thread.id}#${turnIndex} route=${record.route} cat=${res.category} err=${res.errorCode ?? "-"} calls=${state.modelCalls} $${state.costUsd.toFixed(4)}`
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
  const arches = [...new Set(records.map((r) => r.architecture))];
  const summary: Record<string, unknown> = {};
  for (const arch of arches) {
    const list = records.filter((r) => r.architecture === arch);
    const model = list.filter((r) => r.modelInvoked);
    const cost = list.reduce((n, r) => n + (r.costUsd ?? 0), 0);
    summary[arch] = {
      userTurns: list.length,
      modelCalls: model.length,
      emptyAnswers: list.filter((r) => !r.answer.trim()).length,
      validationFailed: list.filter((r) => r.validationFailed).length,
      userVisibleValidationFailed: list.filter((r) => r.errorCode === "validation_failed").length,
      costUsd: cost,
      cacheWarm: model.filter((r) => r.cachePhase === "warm").length,
      cacheReads: model.reduce((n, r) => n + (r.usage?.cache_read_input_tokens ?? 0), 0),
    };
  }
  return summary;
}

function countUserTurns(): number {
  let n = BENCHMARK_09F_ROLLBACK_TURNS.length;
  for (const t of BENCHMARK_09F_THREADS) n += t.turns.length;
  return n;
}

async function main() {
  const live = process.env.BENCHMARK_09F_LIVE === "1";
  loadLocalEnv();
  process.env.CHAT_ENABLED = "true";
  const meta = {
    label: "09F production readiness verification",
    holdout: "not-sergius",
    branch: "experiment/09-claude-first",
    baseCommits: ["bab829f", "61582ea"],
    model: process.env.CHAT_MODEL || HAIKU_45_PRICING.modelId,
    pricing: HAIKU_45_PRICING,
    primaryArchitecture: "c",
    rollbackArchitecture: "a",
    userTurns: countUserTurns(),
    costCapUsd: COST_CAP_USD,
    maxModelCalls: MAX_MODEL_CALLS,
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

  const cRecords = await runArchitecture("c", state, BENCHMARK_09F_THREADS, "");
  allRecords.push(...cRecords);

  if (!state.stopped && state.modelCalls < MAX_MODEL_CALLS) {
    const rollbackThread = [{ id: "rollback-a", category: "rollback", turns: BENCHMARK_09F_ROLLBACK_TURNS }];
    const aRecords = await runArchitecture("a", state, rollbackThread, "");
    allRecords.push(...aRecords);
  }

  const summary = summarize(allRecords);
  const outDir = join(process.cwd(), "src/eval/assistant/09f/reports");
  mkdirSync(outDir, { recursive: true });
  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  const jsonPath = join(outDir, `benchmark-09f-${stamp}.json`);
  const payload = {
    meta: { ...meta, actualModelCalls: state.modelCalls, totalCostUsd: state.costUsd, stopped: state.stopped },
    summary,
    records: allRecords,
  };
  writeFileSync(jsonPath, JSON.stringify(payload, null, 2), "utf8");
  console.log(JSON.stringify({ jsonPath, modelCalls: state.modelCalls, costUsd: state.costUsd, stopped: state.stopped, summary }, null, 2));
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});