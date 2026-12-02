import assert from "node:assert/strict";
import { describe, it } from "node:test";
import type { ModelCallResult } from "./anthropic-caller";
import { runAssistantQuery } from "./assistant-service";

const MODEL_PIPELINE_QUESTION =
  "Hvordan beskriver nettsiden Marius som CRM-superbruker hos Norengros?";

const experimentConfig = {
  chatEnabled: true,
  apiKeyConfigured: true,
  model: "claude-haiku-4-5-20251001",
  architecture: "c" as const,
  experiment09b: true,
};

const legacyConfig = {
  ...experimentConfig,
  architecture: "a" as const,
  experiment09b: false,
};

describe("09B — conversation history pipeline", () => {
  it("variant A ignores history in model call (single userMessage)", async () => {
    let captured: { userMessage?: string; messages?: unknown } = {};
    const res = await runAssistantQuery(
      {
        question: MODEL_PIPELINE_QUESTION,
        lang: "no",
        history: [
          { role: "user", content: "Where does he work now?" },
          { role: "assistant", content: "Marius runs MOC." },
        ],
      },
      {
        config: legacyConfig,
        callModel: async (input) => {
          captured = input;
          return {
            ok: true,
            rawText: JSON.stringify({
              category: "ANSWER",
              answer: "Svar fra modell.",
              sourceIds: ["tab:experience:no"],
            }),
            payload: {
              category: "ANSWER",
              answer: "Svar fra modell.",
              sourceIds: ["tab:experience:no"],
            },
          } satisfies ModelCallResult & { ok: true };
        },
      }
    );
    assert.equal(res.category, "ANSWER");
    assert.ok(captured.userMessage);
    assert.equal(captured.messages, undefined);
    assert.match(captured.userMessage ?? "", /QUESTION:/);
  });

  it("09B sends Messages API history + separate sources turn", async () => {
    let captured: {
      userMessage?: string;
      messages?: { role: string; content: string }[];
      system?: import("./anthropic-caller").AnthropicSystemInput;
    } = {};
  const res = await runAssistantQuery(
      {
        question: "And before that?",
        lang: "en",
        history: [
          { role: "user", content: "Where does Marius work now?" },
          { role: "assistant", content: "He runs Marius Ottesen Consulting (MOC)." },
        ],
      },
      {
        config: experimentConfig,
        callModel: async (input) => {
          captured = input;
          return {
            ok: true,
            rawText: JSON.stringify({
              category: "ANSWER",
              answer: "Before MOC he had other documented roles.",
              sourceIds: ["tab:experience:en"],
            }),
            payload: {
              category: "ANSWER",
              answer: "Before MOC he had other documented roles.",
              sourceIds: ["tab:experience:en"],
            },
          };
        },
      }
    );
    assert.equal(res.category, "ANSWER");
    assert.equal(captured.userMessage, undefined);
    assert.ok(captured.messages);
    assert.equal(captured.messages!.length, 3);
    assert.equal(captured.messages![0].role, "user");
    assert.equal(captured.messages![1].role, "assistant");
    assert.equal(captured.messages![2].role, "user");
    assert.match(captured.messages![2].content, /ADDITIONAL_SOURCES|CURRENT_QUESTION:/);
    assert.match(captured.messages![2].content, /CURRENT_QUESTION:/);
    assert.ok(!captured.messages![2].content.includes("SESSION_HINT"));
    const systemText = Array.isArray(captured.system)
      ? captured.system.map((b) => b.text ?? "").join("")
      : (captured.system ?? "");
    assert.match(systemText, /Prior user\/assistant messages/);
    assert.match(systemText, /CORE_KNOWLEDGE/);
  });

  it("ignores incomplete trailing history and still answers (09F)", async () => {
    const res = await runAssistantQuery(
      {
        question: "Test?",
        lang: "no",
        history: [{ role: "user", content: "Incomplete" }],
      },
      {
        config: experimentConfig,
        callModel: async () => ({
          ok: true,
          payload: {
            category: "NOT_ON_SITE",
            answer: "Ingen dekkende fakta i kilder.",
            sourceIds: [],
          },
        }),
      }
    );
    assert.notEqual(res.errorCode, "invalid_request");
    assert.ok(res.answer.trim().length > 0);
  });

  it("strips leaked internal markers from model answer", async () => {
    const res = await runAssistantQuery(
      { question: MODEL_PIPELINE_QUESTION, lang: "no" },
      {
        config: experimentConfig,
        callModel: async () => ({
          ok: true,
          rawText: JSON.stringify({
            category: "ANSWER",
            answer: "Tekst SESSION_HINT foo SOURCE id=tab:cv:no",
            sourceIds: ["tab:experience:no"],
          }),
          payload: {
            category: "ANSWER",
            answer: "Tekst SESSION_HINT foo SOURCE id=tab:cv:no",
            sourceIds: ["tab:experience:no"],
          },
        }),
      }
    );
    assert.ok(!res.answer.includes("SESSION_HINT"));
    assert.ok(!res.answer.includes("SOURCE id="));
  });
});