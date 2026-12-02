/**
 * 09E.1 live benchmark — A/B/C med kostnadstak.
 *   BENCHMARK_09E1_LIVE=1 npx tsx src/eval/assistant/run-benchmark-09e1.ts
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
import { BENCHMARK_09E1_THREADS, benchmark09e1TurnsPerArchitecture } from "./benchmark-09e1-scenarios";
import { estimateUsdFromUsage, HAIKU_45_PRICING } from "./benchmark-09e1-pricing";
import { autoScoreAnswer } from "./benchmark-09e1-score";

const COST_CAP_USD = 2.5;
const MAX_MODEL_CALLS = 45;
const ARCHITECTURES: AssistantArchitecture[] = ["a", "b", "c"];

export type BenchmarkRecord = {
  runAt: string;
  architecture: AssistantArchitecture;
  threadId: string;
  threadCategory: string;
  turnIndex: number;
  question: string;
  lang: string;
  historyTurnCount: number;
  route: "deterministic" | "model" | "pre_model_policy";
  category: string;
  answer: string;
  sourceIds: string[];
  urls: string[];
  errorCode?: string;
  modelInvoked: boolean;
  validationFailed: boolean;
  latencyMs: number;
  usage?: ModelTokenUsage;
  costUsd?: number;
  autoScore: ReturnType<typeof autoScoreAnswer>;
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

function classifyRoute(modelInvoked: boolean, errorCode?: string, category?: string): BenchmarkRecord["route"] {
  if (errorCode === "invalid_request" || category === "OFF_TOPIC" || category === "RESTRICTED") {
    if (!modelInvoked) return "pre_model_policy";
  }
  return modelInvoked ? "model" : "deterministic";
}

async function runArchitecture(arch: AssistantArchitecture, state: { modelCalls: number; costUsd: number }) {
  const records: BenchmarkRecord[] = [];
  const env = { ...process.env, ASSISTANT_ARCH: arch, CHAT_ENABLED: "true" };
  const model = process.env.CHAT_MODEL?.trim() || HAIKU_45_PRICING.modelId;

  for (const thread of BENCHMARK_09E1_THREADS) {
    const history: { role: "user" | "assistant"; content: string }[] = [];

    for (let turnIndex = 0; turnIndex < thread.turns.length; turnIndex++) {
      const turn = thread.turns[turnIndex];
      let modelInvoked = false;
      let validationFailed = false;
      let usage: ModelTokenUsage | undefined;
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
        modelInvoked = true;
        if (state.modelCalls >= MAX_MODEL_CALLS) {
          return { ok: false, code: "model_error", message: "Benchmark call cap reached." };
        }
        const projected = state.costUsd;
        if (projected >= COST_CAP_USD) {
          return { ok: false, code: "model_error", message: "Benchmark cost cap reached." };
        }
        const result = await callAnthropicModel({
          apiKey: input.apiKey,
          model: input.model,
          system: input.system,
          userMessage: input.userMessage,
          messages: input.messages,
          maxOutputTokens: input.maxOutputTokens,
          signal: input.signal,
        });
        if (result.ok && result.usage) {
          usage = result.usage;
          const callCost = estimateUsdFromUsage(result.usage);
          state.costUsd += callCost;
          state.modelCalls += 1;
          if (state.costUsd > COST_CAP_USD) {
            return { ok: false, code: "model_error", message: "Cost cap exceeded after call." };
          }
        } else if (result.ok) {
          state.modelCalls += 1;
        }
        if (!result.ok && result.code === "parse_error") validationFailed = true;
        return result;
      };

      const res = await runAssistantQuery(
        { question: turn.question, lang: turn.lang, history: arch === "a" ? undefined : [...history] },
        { config, callModel }
      );

      const latencyMs = Date.now() - started;
      if (res.errorCode === "validation_failed") validationFailed = true;

      const record: BenchmarkRecord = {
        runAt: new Date().toISOString(),
        architecture: arch,
        threadId: thread.id,
        threadCategory: thread.category,
        turnIndex,
        question: turn.question,
        lang: turn.lang,
        historyTurnCount: history.length / 2,
        route: classifyRoute(modelInvoked, res.errorCode, res.category),
        category: res.category,
        answer: res.answer,
        sourceIds: res.sourceIds,
        urls: res.urls,
        errorCode: res.errorCode,
        modelInvoked,
        validationFailed,
        latencyMs,
        usage,
        costUsd: usage ? estimateUsdFromUsage(usage) : undefined,
        autoScore: autoScoreAnswer({
          category: res.category,
          answer: res.answer,
          question: turn.question,
          threadCategory: thread.category,
          architecture: arch,
          modelInvoked,
          validationFailed,
        }),
      };
      records.push(record);

      if (arch !== "a") {
        history.push({ role: "user", content: turn.question });
        history.push({ role: "assistant", content: res.answer });
      }

      if (state.costUsd >= COST_CAP_USD) {
        return records;
      }
      if (state.modelCalls >= MAX_MODEL_CALLS) {
        return records;
      }
    }
  }
  return records;
}

function summarize(records: BenchmarkRecord[]) {
  const byArch: Record<string, BenchmarkRecord[]> = { a: [], b: [], c: [] };
  for (const r of records) byArch[r.architecture].push(r);

  const summary: Record<string, unknown> = {};
  for (const arch of ARCHITECTURES) {
    const list = byArch[arch];
    const modelCalls = list.filter((r) => r.modelInvoked).length;
    const det = list.filter((r) => r.route === "deterministic").length;
    const cacheReads = list.reduce((n, r) => n + (r.usage?.cache_read_input_tokens ?? 0), 0);
    const cacheWrites = list.reduce((n, r) => n + (r.usage?.cache_creation_input_tokens ?? 0), 0);
    const cost = list.reduce((n, r) => n + (r.costUsd ?? 0), 0);
    const avgLatency =
      list.filter((r) => r.modelInvoked).reduce((n, r) => n + r.latencyMs, 0) /
      Math.max(1, list.filter((r) => r.modelInvoked).length);
    const scores = list.map((r) => Number(r.autoScore.factual));
    const avgScore = scores.reduce((a, b) => a + b, 0) / Math.max(1, scores.length);
    summary[arch] = { turns: list.length, modelCalls, deterministic: det, costUsd: cost, cacheReads, cacheWrites, avgLatencyMs: avgLatency, avgAutoFactual: avgScore };
  }
  return summary;
}

function writeMarkdown(reportPath: string, payload: { records: BenchmarkRecord[]; summary: unknown; meta: unknown }) {
  const lines: string[] = [
    "# 09E.1 Live Claude Benchmark",
    "",
    `Generated: ${new Date().toISOString()}`,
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
      `- **Sources:** ${r.sourceIds.join(", ") || "—"}`,
      `- **Latency:** ${r.latencyMs} ms`,
      `- **Cost:** ${r.costUsd != null ? `$${r.costUsd.toFixed(4)}` : "—"}`,
      `- **Usage:** ${r.usage ? JSON.stringify(r.usage) : "—"}`,
      `- **Auto factual score:** ${r.autoScore.factual} (human review: ${r.autoScore.requiresHumanReview})`,
      "",
      r.answer,
      ""
    );
  }
  writeFileSync(reportPath, lines.join("\n"), "utf8");
}

async function main() {
  const live = process.env.BENCHMARK_09E1_LIVE === "1";
  loadLocalEnv();
  process.env.CHAT_ENABLED = "true";

  const meta = {
    branch: "experiment/09-claude-first",
    expectedHead: "0eac101",
    model: process.env.CHAT_MODEL || HAIKU_45_PRICING.modelId,
    pricing: HAIKU_45_PRICING,
    turnsPerArchitecture: benchmark09e1TurnsPerArchitecture(),
    costCapUsd: COST_CAP_USD,
    maxModelCalls: MAX_MODEL_CALLS,
    apiKeyConfigured: Boolean(process.env.ANTHROPIC_API_KEY?.trim()),
    vercelProductionVerified: false,
  };

  const outDir = join(process.cwd(), "src/eval/assistant/09e1/reports");
  mkdirSync(outDir, { recursive: true });

  if (!live) {
    console.log("09E.1 benchmark plan (dry run)");
    console.log(JSON.stringify(meta, null, 2));
    console.log(`Turns per arch: ${meta.turnsPerArchitecture}, total model calls (max if all hit model): ${meta.turnsPerArchitecture * 3}`);
    console.log("Set BENCHMARK_09E1_LIVE=1 to execute.");
    return;
  }

  if (!meta.apiKeyConfigured) {
    console.error("ANTHROPIC_API_KEY not available — aborting.");
    process.exit(1);
  }

  const state = { modelCalls: 0, costUsd: 0 };
  const allRecords: BenchmarkRecord[] = [];

  for (const arch of ARCHITECTURES) {
    const part = await runArchitecture(arch, state);
    allRecords.push(...part);
    if (state.costUsd >= COST_CAP_USD || state.modelCalls >= MAX_MODEL_CALLS) break;
  }

  const summary = summarize(allRecords);
  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  const jsonPath = join(outDir, `benchmark-09e1-${stamp}.json`);
  const mdPath = join(outDir, `benchmark-09e1-${stamp}.md`);
  const payload = {
    meta: { ...meta, actualModelCalls: state.modelCalls, totalCostUsd: state.costUsd },
    summary,
    records: allRecords,
  };
  writeFileSync(jsonPath, JSON.stringify(payload, null, 2), "utf8");
  writeMarkdown(mdPath, payload);

  console.log(
    JSON.stringify(
      { jsonPath, mdPath, modelCalls: state.modelCalls, costUsd: state.costUsd, summary },
      null,
      2
    )
  );
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});