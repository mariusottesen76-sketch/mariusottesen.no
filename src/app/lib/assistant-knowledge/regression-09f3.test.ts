import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { runAssistantQuery } from "./assistant-service";
import { getAssistantRuntimeConfig } from "./assistant-config";
import { resolveConversationFocusWithHistory } from "./conversation-reference";
import type { AssistantHistoryMessage } from "./assistant-types";
import { tryGroundedEmployerContextAnswer } from "./grounded-context-answer";

const claudeFirstDeps = {
  config: {
    ...getAssistantRuntimeConfig(),
    chatEnabled: true,
    apiKeyConfigured: true,
    architecture: "c" as const,
  },
  callModel: async () => ({
    ok: true as const,
    payload: {
      category: "ANSWER" as const,
      answer: "Svar fra modell innenfor gjeldende arbeidsgiverkontekst.",
      sourceIds: ["career:cv-registry:no"],
    },
  }),
};

describe("regression 09F.3 conversational context", () => {
  it("multi-step career chain sets conversationFocus on each turn", async () => {
    const history: AssistantHistoryMessage[] = [];
    const turns: { q: string; expectEmployer?: string }[] = [
      { q: "Hva jobber Marius med i dag?" },
      {
        q: "Hva gjorde han før det?",
        expectEmployer: "franzefoss",
      },
      {
        q: "Hvor mange var i teamet hans der?",
        expectEmployer: "franzefoss",
      },
      {
        q: "Og før det?",
        expectEmployer: "norengros",
      },
    ];

    for (const turn of turns) {
      const focusBefore = resolveConversationFocusWithHistory(turn.q, undefined, history);
      if (turn.expectEmployer) {
        assert.equal(
          focusBefore?.employerKey,
          turn.expectEmployer,
          `retrieval focus for: ${turn.q}`
        );
      }

      const res = await runAssistantQuery(
        { question: turn.q, lang: "no", history: history.length ? history : undefined },
        claudeFirstDeps
      );
      assert.notEqual(res.category, "OFF_TOPIC", turn.q);
      if (turn.expectEmployer) {
        assert.equal(res.conversationFocus?.employerKey, turn.expectEmployer, turn.q);
      }
      history.push({ role: "user", content: turn.q });
      history.push({
        role: "assistant",
        content:
          turn.expectEmployer === "franzefoss"
            ? "Han var salgssjef i Franzefoss Minerals."
            : turn.expectEmployer === "norengros"
              ? "Han var salgssjef i Norengros."
              : "Han driver MOC (Marius Ottesen Consulting).",
      });
    }
  });

  it("authoritative grounded answer uses resolved focus for «der»", () => {
    const history: AssistantHistoryMessage[] = [
      { role: "user", content: "Fortell om forrige stilling." },
      {
        role: "assistant",
        content: "Han var salgssjef i Franzefoss Minerals med personalansvar.",
      },
    ];
    const focus = resolveConversationFocusWithHistory(
      "Hvor mange hadde han personalansvar for?",
      undefined,
      history
    );
    assert.equal(focus?.employerKey, "franzefoss");
    const auth = tryGroundedEmployerContextAnswer("Hvor mange hadde han personalansvar for?", "no", {
      employerKey: focus?.employerKey,
    });
    assert.ok(auth?.answer && /20|salgsrådgiver/i.test(auth.answer));
  });

  it("English before-that follow-up resolves prior employer", () => {
    const history: AssistantHistoryMessage[] = [
      { role: "user", content: "What does Marius do now?" },
      {
        role: "assistant",
        content: "He runs Marius Ottesen Consulting (MOC) focusing on commercial development.",
      },
    ];
    const focus = resolveConversationFocusWithHistory("What did he do before that?", undefined, history);
    assert.equal(focus?.employerKey, "franzefoss");
  });

  it("15-turn history still resolves scoped follow-up", async () => {
    const history: AssistantHistoryMessage[] = [];
    for (let i = 1; i <= 14; i++) {
      history.push({ role: "user", content: `Neutral question ${i} about consulting.` });
      history.push({ role: "assistant", content: `Neutral answer ${i} about MOC services.` });
    }
    history.push({ role: "user", content: "What about his sales leadership?" });
    history.push({
      role: "assistant",
      content: "At Franzefoss Minerals he was sales director with people management.",
    });

    const focus = resolveConversationFocusWithHistory("And before that?", undefined, history);
    assert.equal(focus?.employerKey, "norengros");

    const res = await runAssistantQuery(
      { question: "And before that?", lang: "en", history },
      claudeFirstDeps
    );
    assert.notEqual(res.category, "OFF_TOPIC");
    assert.equal(res.conversationFocus?.employerKey, "norengros");
  });
});