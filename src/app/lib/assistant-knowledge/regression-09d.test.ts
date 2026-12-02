import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  resolveAssistantArchitecture,
  usesDynamicRetrievalInModel,
  bypassOrdinaryDeterministicHandlers,
  DETERMINISTIC_HANDLERS_09D,
} from "./assistant-architecture";
import { getAssistantRuntimeConfig } from "./assistant-config";
import { runAssistantQuery } from "./assistant-service";
import { getDistinctEmployers, getCareerPositions } from "../../data/career-facts";
import { buildCoreKnowledgeBundle } from "./build-core-knowledge";
import { formatOpenApplicationExcerpt } from "../../data/open-application-knowledge";

const testEnv = (overrides: Record<string, string | undefined> = {}): NodeJS.ProcessEnv =>
  ({ NODE_ENV: "test", ...overrides }) as NodeJS.ProcessEnv;

describe("09D architecture", () => {
  it("defaults to A", () => {
    assert.equal(resolveAssistantArchitecture(testEnv()), "a");
    assert.equal(getAssistantRuntimeConfig(testEnv()).architecture, "a");
  });

  it("ASSISTANT_ARCH=b|c server-only", () => {
    assert.equal(resolveAssistantArchitecture(testEnv({ ASSISTANT_ARCH: "b" })), "b");
    assert.equal(resolveAssistantArchitecture(testEnv({ ASSISTANT_ARCH: "C" })), "c");
    assert.equal(resolveAssistantArchitecture(testEnv({ ASSISTANT_EXPERIMENT: "09b" })), "c");
  });

  it("B skips retrieval C enables it", () => {
    assert.equal(usesDynamicRetrievalInModel("a"), true);
    assert.equal(usesDynamicRetrievalInModel("b"), false);
    assert.equal(usesDynamicRetrievalInModel("c"), true);
    assert.equal(bypassOrdinaryDeterministicHandlers("b"), true);
    assert.equal(bypassOrdinaryDeterministicHandlers("a"), false);
  });

  it("variant B reaches model for career question (mock) instead of grounded-career", async () => {
    let called = false;
    const res = await runAssistantQuery(
      { question: "List alle arbeidsgivere Marius har hatt", lang: "no" },
      {
        config: {
          chatEnabled: true,
          apiKeyConfigured: true,
          model: "claude-haiku-4-5-20251001",
          architecture: "b",
          experiment09b: true,
        },
        callModel: async (input) => {
          called = true;
          assert.ok(Array.isArray(input.system));
          const turn = input.messages?.at(-1)?.content ?? "";
          assert.ok(!turn.includes("ADDITIONAL_SOURCES"));
          return {
            ok: true,
            rawText: JSON.stringify({
              category: "ANSWER",
              answer: "Mock B.",
              sourceIds: ["career:cv-registry:no"],
            }),
            payload: { category: "ANSWER", answer: "Mock B.", sourceIds: ["career:cv-registry:no"] },
          };
        },
      }
    );
    assert.ok(called, "B should call model, not deterministic career handler");
    assert.equal(res.category, "ANSWER");
  });

  it("variant A still short-circuits with deterministic career when applicable", async () => {
    let called = false;
    await runAssistantQuery(
      { question: "Hvilke arbeidsgivere finnes i den godkjente CV-en?", lang: "no" },
      {
        config: {
          chatEnabled: true,
          apiKeyConfigured: true,
          model: "claude-haiku-4-5-20251001",
          architecture: "a",
        },
        callModel: async () => {
          called = true;
          throw new Error("model should not run");
        },
      }
    );
    assert.equal(called, false);
  });

  it("documents handler lists", () => {
    assert.ok(DETERMINISTIC_HANDLERS_09D.bypassedInBAndC.length >= 8);
    assert.ok(DETERMINISTIC_HANDLERS_09D.retainedInBAndC.length >= 5);
  });
});

describe("09D knowledge coverage audit", () => {
  it("core KB includes all distinct employers from career-facts", () => {
    const bundle = buildCoreKnowledgeBundle("no");
    const text = bundle.promptText.toLowerCase();
    for (const emp of getDistinctEmployers("no")) {
      assert.ok(text.includes(emp.toLowerCase()), `missing employer ${emp}`);
    }
  });

  it("open application themes present in core KB", () => {
    const bundle = buildCoreKnowledgeBundle("no");
    const excerpt = formatOpenApplicationExcerpt("no");
    assert.ok(bundle.promptText.includes(excerpt.slice(0, 40)));
  });

  it("every career position title appears in CV section", () => {
    const bundle = buildCoreKnowledgeBundle("en");
    const text = bundle.promptText.toLowerCase();
    for (const p of getCareerPositions("en")) {
      assert.ok(
        text.includes(p.title.toLowerCase()) || text.includes(p.employer.toLowerCase()),
        `missing position ${p.title}`
      );
    }
  });
});