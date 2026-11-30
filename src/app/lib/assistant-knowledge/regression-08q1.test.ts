import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { resolveConversationFocus } from "./conversation-context";
import { detectTopicKeyInText, isTopicFollowUpQuestion } from "./conversation-topic";
import { runAssistantQuery } from "./assistant-service";
import { isAcademicGradeOrGpaQuestion } from "./grounded-academic-facts";

const mockConfig = {
  chatEnabled: true,
  apiKeyConfigured: true,
  model: "claude-haiku-4-5-20251001",
};

describe("08Q.1 — explicit topic overrides client context", () => {
  it("resolves career when asking about ledererfaring after education context", () => {
    const focus = resolveConversationFocus("Hva med hans ledererfaring?", { topicKey: "education" });
    assert.equal(focus?.topicKey, "career");
    assert.equal(isTopicFollowUpQuestion("Hva med hans ledererfaring?", "education"), false);
    assert.equal(
      isAcademicGradeOrGpaQuestion("Hva med hans ledererfaring?", { topicKey: "education" }),
      false
    );
  });

  it("keeps education follow-up for I hvilke fag?", () => {
    assert.equal(isTopicFollowUpQuestion("I hvilke fag?", "education"), true);
    const focus = resolveConversationFocus("I hvilke fag?", { topicKey: "education" });
    assert.equal(focus?.topicKey, "education");
  });

  it("switches education → career (arbeidserfaring)", () => {
    assert.equal(detectTopicKeyInText("Hva med hans arbeidserfaring?"), "career");
    const focus = resolveConversationFocus("Hva med hans arbeidserfaring?", { topicKey: "education" });
    assert.equal(focus?.topicKey, "career");
  });

  it("switches career → competence", () => {
    const focus = resolveConversationFocus("Hva med kjernekompetansen hans?", { topicKey: "career" });
    assert.equal(focus?.topicKey, "competence");
  });

  it("switches MOC → Row", () => {
    const focus = resolveConversationFocus("Hva med Row Solutions?", { topicKey: "moc" });
    assert.equal(focus?.topicKey, "row");
  });

  it("switches results → AI projects", () => {
    const focus = resolveConversationFocus("Hva med AI-prosjektene?", { topicKey: "results" });
    assert.equal(focus?.topicKey, "ai_projects");
  });

  it("pipeline: education then ledererfaring returns leadership not grades", async () => {
    const edu = await runAssistantQuery(
      { question: "Hvor mange studiepoeng har han fra BI?", lang: "no" },
      { config: mockConfig }
    );
    assert.equal(edu.category, "ANSWER");
    assert.equal(edu.conversationFocus?.topicKey, "education");
    assert.match(edu.answer, /105|EMM/i);

    const lead = await runAssistantQuery(
      {
        question: "Hva med hans ledererfaring?",
        lang: "no",
        context: edu.conversationFocus,
      },
      { config: mockConfig }
    );
    assert.equal(lead.category, "ANSWER");
    assert.equal(lead.conversationFocus?.topicKey, "career");
    assert.doesNotMatch(lead.answer, /karakter\s+[AB]/i);
    assert.match(lead.answer, /leder|erfaring|personalansvar|salgs/i);
  });

  it("pipeline: A → hvilke fag chain intact", async () => {
    const a1 = await runAssistantQuery({ question: "Har han fått A?", lang: "no" }, { config: mockConfig });
    assert.equal(a1.category, "ANSWER");
    const a2 = await runAssistantQuery(
      { question: "I hvilke fag?", lang: "no", context: a1.conversationFocus },
      { config: mockConfig }
    );
    assert.equal(a2.category, "ANSWER");
    assert.match(a2.answer, /Strategisk|Generative|Kommunikasjon/i);
  });

  it("employer follow-up hva gjorde han der still works", async () => {
    const first = await runAssistantQuery({ question: "Fortell om Franzefoss", lang: "no" }, { config: mockConfig });
    assert.equal(first.conversationFocus?.employerKey, "franzefoss");
    const second = await runAssistantQuery(
      { question: "Hva gjorde han der?", lang: "no", context: first.conversationFocus },
      { config: mockConfig }
    );
    assert.equal(second.category, "ANSWER");
    assert.match(second.answer, /Franzefoss/i);
  });
});