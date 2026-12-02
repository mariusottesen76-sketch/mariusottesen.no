/**
 * 09D smoke — kjør lokalt med godkjent API-nøkkel:
 *   SMOKE_09D_LIVE=1 CHAT_ENABLED=true ASSISTANT_ARCH=a|b|c npx tsx src/eval/assistant/run-smoke-09d.ts
 *
 * Uten SMOKE_09D_LIVE: skriver plan og estimater (ingen API-kall).
 */
import { getAssistantRuntimeConfig } from "../../app/lib/assistant-knowledge/assistant-config";
import { resolveAssistantArchitecture } from "../../app/lib/assistant-knowledge/assistant-architecture";
import { runAssistantQuery } from "../../app/lib/assistant-knowledge/assistant-service";
import {
  SMOKE_09D_SCENARIOS,
  SMOKE_09D_ARCHITECTURES,
  estimateSmoke09dCallCount,
  estimateSmoke09dCostUsdPerArchitecture,
  SMOKE_09D_MAX_CALLS,
  SMOKE_09D_SUGGESTED_COST_CAP_USD,
} from "./smoke-09d-scenarios";

const live = process.env.SMOKE_09D_LIVE === "1";

async function runOne(arch: "a" | "b" | "c", scenarioId: string, question: string, lang: "no" | "en", history?: { role: "user" | "assistant"; content: string }[]) {
  const env = { ...process.env, ASSISTANT_ARCH: arch, CHAT_ENABLED: "true" };
  const config = { ...getAssistantRuntimeConfig(env), architecture: arch };
  const res = await runAssistantQuery({ question, lang, history }, { config });
  return { scenarioId, arch, category: res.category, answerLen: res.answer.length, sourceIds: res.sourceIds, errorCode: res.errorCode };
}

async function main() {
  const calls = estimateSmoke09dCallCount();
  console.log("Smoke 09D plan");
  console.log(`  Scenarios: ${SMOKE_09D_SCENARIOS.length}`);
  console.log(`  Architectures: ${SMOKE_09D_ARCHITECTURES.join(", ")}`);
  console.log(`  Estimated calls: ${calls} (cap ${SMOKE_09D_MAX_CALLS})`);
  for (const arch of SMOKE_09D_ARCHITECTURES) {
    console.log(`  Est. cost ${arch}: ~$${estimateSmoke09dCostUsdPerArchitecture(arch).toFixed(2)} (heuristikk)`);
  }
  console.log(`  Suggested cost cap before live run: $${SMOKE_09D_SUGGESTED_COST_CAP_USD}`);
  console.log(`  Current ASSISTANT_ARCH: ${resolveAssistantArchitecture(process.env)}`);

  if (!live) {
    console.log("\nDry run — set SMOKE_09D_LIVE=1 to execute (requires ANTHROPIC_API_KEY).");
    return;
  }

  if (!process.env.ANTHROPIC_API_KEY?.trim()) {
    console.error("ANTHROPIC_API_KEY mangler — avbryter.");
    process.exit(1);
  }

  let callCount = 0;
  const results: unknown[] = [];

  for (const arch of SMOKE_09D_ARCHITECTURES) {
    for (const s of SMOKE_09D_SCENARIOS) {
      if (callCount >= SMOKE_09D_MAX_CALLS) break;
      const r1 = await runOne(arch, s.id, s.question, s.lang);
      results.push(r1);
      callCount++;

      if (s.followUp && callCount < SMOKE_09D_MAX_CALLS) {
        const history = [
          { role: "user" as const, content: s.question },
          { role: "assistant" as const, content: "[smoke placeholder]" },
        ];
        const r2 = await runOne(arch, `${s.id}-followup`, s.followUp, s.lang, history);
        results.push(r2);
        callCount++;
      }
    }
  }

  console.log(JSON.stringify({ callCount, results }, null, 2));
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});