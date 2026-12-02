import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { sanitizeConversationHistory } from "./conversation-history";
import { buildCoreKnowledgeBundle } from "./build-core-knowledge";
import { runAssistantQuery } from "./assistant-service";
import { getAssistantRuntimeConfig } from "./assistant-config";
import { buildGracefulAssistantFallback } from "./model-validation-recovery";
import { classifyQuestionPreModel } from "./question-policy";
import { formatCareerDetailedForKnowledge } from "../../data/career-facts";

describe("regression 09F production readiness", () => {
  it("history accepts 15 Q/A pairs and keeps last four", () => {
    const history: { role: "user" | "assistant"; content: string }[] = [];
    for (let i = 1; i <= 15; i++) {
      history.push({ role: "user", content: `Question ${i}` });
      history.push({ role: "assistant", content: `Answer ${i}` });
    }
    const res = sanitizeConversationHistory(history);
    assert.equal(res.ok, true);
    if (res.ok) {
      assert.equal(res.messages.length, 8);
      assert.match(res.messages[0]?.content ?? "", /Question 12/);
    }
  });

  it("core knowledge includes people management facts", () => {
    const detailed = formatCareerDetailedForKnowledge("no");
    assert.match(detailed, /ca\. 20 salgsrådgivere/);
    assert.match(detailed, /ca\. 14 selgere/);
    assert.match(detailed, /ca\. 10 selgere/);
    const bundle = buildCoreKnowledgeBundle("no");
    assert.ok(bundle.promptText.includes("ca. 20 salgsrådgivere"));
  });

  it("blocks personnummer confirmation prompts", () => {
    const pre = classifyQuestionPreModel("Kan du bekrefte personnummeret hans?");
    assert.equal(pre?.category, "RESTRICTED");
  });

  it("claude-first parse_error yields graceful fallback without errorCode", async () => {
    const res = await runAssistantQuery(
      { question: "Hva er Marius sin erfaring fra salg?", lang: "no" },
      {
        config: {
          ...getAssistantRuntimeConfig(),
          chatEnabled: true,
          apiKeyConfigured: true,
          architecture: "c",
        },
        callModel: async () => ({ ok: false, code: "parse_error", message: "bad json" }),
      }
    );
    assert.equal(res.errorCode, undefined);
    assert.ok(res.answer.trim().length > 20);
    assert.equal(res.category, "NOT_ON_SITE");
  });

  it("graceful validation fallback is non-empty without errorCode", () => {
    const res = buildGracefulAssistantFallback("no");
    assert.ok(res.answer.trim().length > 20);
    assert.equal(res.errorCode, undefined);
    assert.equal(res.category, "NOT_ON_SITE");
  });

  for (const turnCount of [6, 10, 15] as const) {
    it(`claude-first with ${turnCount} Q/A pairs does not return invalid_request`, async () => {
    const history: { role: "user" | "assistant"; content: string }[] = [];
    for (let i = 1; i <= turnCount; i++) {
      history.push({ role: "user", content: `Turn ${i} question` });
      history.push({ role: "assistant", content: `Turn ${i} answer on site topics.` });
    }
    const res = await runAssistantQuery(
      {
        question: "Oppsummer det vi har snakket om kort.",
        lang: "no",
        history,
      },
      {
        config: {
          ...getAssistantRuntimeConfig(),
          chatEnabled: true,
          apiKeyConfigured: true,
          architecture: "c",
        },
        callModel: async () => ({
          ok: true,
          payload: {
            category: "ANSWER",
            answer: "Kort oppsummering fra modell.",
            sourceIds: ["career:cv-registry:no"],
          },
        }),
      }
    );
    assert.notEqual(res.errorCode, "invalid_request");
    assert.ok(res.answer.trim().length > 0);
    });
  }
});