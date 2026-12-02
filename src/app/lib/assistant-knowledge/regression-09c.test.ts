import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { buildCoreKnowledgeBundle } from "./build-core-knowledge";
import { runAssistantQuery } from "./assistant-service";

const enabledConfig = {
  chatEnabled: true,
  apiKeyConfigured: true,
  model: "claude-haiku-4-5-20251001",
  architecture: "c" as const,
  experiment09b: true,
};

/** Deterministiske svar før modell — dokumentert for 09D, ikke endret i 09C. */
export const DETERMINISTIC_PRE_MODEL_BLOCKERS_09D = [
  "question-policy / classifyQuestionPreModel (OFF_TOPIC, RESTRICTED)",
  "grounded-factual / career / education / academic grade gates",
  "grounded-overview / tab-section / simple-consulting shortcuts",
  "authoritative-before-not-on-site etter NOT_ON_SITE fra modell",
  "source-selection max 3 kilder i Variant A og experiment user-turn",
  "employer-list regex og conversationFocus allowlist",
] as const;

describe("09C experiment integration", () => {
  it("logs core KB size metrics for NO and EN", () => {
    const no = buildCoreKnowledgeBundle("no");
    const en = buildCoreKnowledgeBundle("en");
    assert.ok(no.charCount > 0 && en.charCount > 0);
    assert.notEqual(no.charCount, en.charCount);
    assert.ok(no.sourceIds.every((id) => id.endsWith(":no")));
    assert.ok(en.sourceIds.every((id) => id.endsWith(":en")));
  });

  it("mock model path receives cached system blocks with CORE_KNOWLEDGE", async () => {
    let sawCore = false;
    await runAssistantQuery(
      {
        question:
          "Hvordan beskriver nettsiden Marius som CRM-superbruker hos Norengros?",
        lang: "no",
        history: [],
      },
      {
        config: enabledConfig,
        callModel: async (input) => {
          const system = input.system;
          if (Array.isArray(system)) {
            const joined = system.map((b) => b.text ?? "").join("");
            sawCore = joined.includes("CORE_KNOWLEDGE") && joined.includes("career:cv-registry:no");
            assert.equal(system[0]?.cache_control?.type, "ephemeral");
          }
          return {
            ok: true,
            rawText: JSON.stringify({
              category: "ANSWER",
              answer: "Marius har hatt flere arbeidsgivere dokumentert i CV.",
              sourceIds: ["career:cv-registry:no"],
            }),
            payload: {
              category: "ANSWER",
              answer: "Marius har hatt flere arbeidsgivere dokumentert i CV.",
              sourceIds: ["career:cv-registry:no"],
            },
          };
        },
      }
    );
    assert.ok(sawCore, "experiment call should include core knowledge in system");
  });

  it("documents deterministic blockers list for 09D", () => {
    assert.ok(DETERMINISTIC_PRE_MODEL_BLOCKERS_09D.length >= 5);
  });
});