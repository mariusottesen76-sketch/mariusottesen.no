import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  isAcademicGradeOrGpaQuestion,
  tryGroundedAcademicFactsAnswer,
} from "./grounded-academic-facts";
import {
  resolveConversationFocus,
  sanitizeClientContext,
} from "./conversation-context";
import { isTopicFollowUpQuestion } from "./conversation-topic";
import { runAssistantQuery } from "./assistant-service";
import { classifyQuestionPreModel } from "./question-policy";

const mockConfig = {
  chatEnabled: true,
  apiKeyConfigured: true,
  model: "claude-haiku-4-5-20251001",
};

describe("08Q — academic detection without theme words", () => {
  const directNo = [
    "Har Marius fått A?",
    "Har han fått A?",
    "Hva var karakterene hans?",
    "Hvor mange studiepoeng har han?",
  ];
  for (const q of directNo) {
    it(`detects academic intent: ${q}`, () => {
      assert.equal(isAcademicGradeOrGpaQuestion(q), true);
      assert.equal(classifyQuestionPreModel(q), null);
      const grounded = tryGroundedAcademicFactsAnswer(q, "no");
      assert.ok(grounded);
      assert.ok(grounded!.sourceIds.includes("tab:cv:no"));
    });
  }

  it("G01: follow-up «I hvilke fag?» with education topicKey", () => {
    assert.equal(isTopicFollowUpQuestion("I hvilke fag?", "education"), true);
    const focus = resolveConversationFocus("I hvilke fag?", { topicKey: "education" });
    assert.equal(focus?.topicKey, "education");
    const grounded = tryGroundedAcademicFactsAnswer("I hvilke fag?", "no", focus);
    assert.ok(grounded);
    assert.match(grounded!.answer, /Strategisk|Generative|Kommunikasjon/i);
  });

  it("G02: sanitizeClientContext allowlists topicKey", () => {
    assert.deepEqual(sanitizeClientContext({ topicKey: "education" }), { topicKey: "education" });
    assert.equal(sanitizeClientContext({ topicKey: "pizza" }), undefined);
    assert.deepEqual(sanitizeClientContext({ employerKey: "franzefoss", topicKey: "education" }), {
      employerKey: "franzefoss",
      topicKey: "education",
    });
  });
});

describe("08Q — conversation chains (no live model)", () => {
  it("C01: Marius A → hvilke fag → studiepoeng", async () => {
    const a1 = await runAssistantQuery({ question: "Har Marius fått A?", lang: "no" }, { config: mockConfig });
    assert.equal(a1.category, "ANSWER");
    assert.notEqual(a1.category, "OFF_TOPIC");
    assert.match(a1.answer, /Ja|A/i);
    assert.equal(a1.conversationFocus?.topicKey, "education");

    const a2 = await runAssistantQuery(
      { question: "I hvilke fag?", lang: "no", context: a1.conversationFocus },
      { config: mockConfig }
    );
    assert.equal(a2.category, "ANSWER");
    assert.match(a2.answer, /Generative|Strategisk|Kommunikasjon/i);
    assert.equal(a2.conversationFocus?.topicKey, "education");

    const a3 = await runAssistantQuery(
      { question: "Hvor mange studiepoeng?", lang: "no", context: a2.conversationFocus },
      { config: mockConfig }
    );
    assert.equal(a3.category, "ANSWER");
    assert.match(a3.answer, /105/);
  });

  it("C02: han fått A (pronoun)", async () => {
    const res = await runAssistantQuery({ question: "Har han fått A?", lang: "no" }, { config: mockConfig });
    assert.equal(res.category, "ANSWER");
    assert.match(res.answer, /A/i);
    assert.ok(res.sourceIds.length > 0);
  });

  it("C03: English GPA then which courses", async () => {
    const g1 = await runAssistantQuery(
      { question: "What was his GPA?", lang: "en" },
      { config: mockConfig }
    );
    assert.equal(g1.category, "ANSWER");
    assert.match(g1.answer, /3[,.]78|Utah/i);
    assert.equal(g1.conversationFocus?.topicKey, "education");

    const g2 = await runAssistantQuery(
      { question: "Which subjects?", lang: "en", context: g1.conversationFocus },
      { config: mockConfig }
    );
    assert.equal(g2.category, "ANSWER");
    assert.match(g2.answer, /Strategic|Generative|Communication/i);
  });

  it("C04: explicit topic shift to Franzefoss drops education-only follow-up", async () => {
    const edu = await runAssistantQuery({ question: "Hvilke karakterer har han?", lang: "no" }, { config: mockConfig });
    assert.equal(edu.conversationFocus?.topicKey, "education");
    const car = await runAssistantQuery(
      { question: "Fortell om Franzefoss", lang: "no", context: edu.conversationFocus },
      { config: mockConfig }
    );
    assert.equal(car.category, "ANSWER");
    assert.equal(car.conversationFocus?.employerKey, "franzefoss");
  });

  it("C05: correction after undocumented claim", async () => {
    const res = await runAssistantQuery(
      {
        question: "Du sa at karakterene ikke var dokumentert. Stemmer det?",
        lang: "no",
      },
      { config: mockConfig }
    );
    assert.equal(res.category, "ANSWER");
    assert.match(res.answer, /dokumentert/i);
    assert.doesNotMatch(res.answer, /OFF_TOPIC/i);
  });

  it("C06: how many A grades", async () => {
    const res = await runAssistantQuery(
      { question: "Hvor mange A-er har han?", lang: "no" },
      { config: mockConfig }
    );
    assert.equal(res.category, "ANSWER");
    assert.match(res.answer, /\d/);
    assert.match(res.answer, /105|A/i);
  });

  it("C07: GPA follow-up in Norwegian", async () => {
    const res = await runAssistantQuery(
      { question: "Og GPA?", lang: "no", context: { topicKey: "education" } },
      { config: mockConfig }
    );
    assert.equal(res.category, "ANSWER");
    assert.match(res.answer, /GPA|3[,.]78/i);
  });

  it("C08: BI courses explicit", async () => {
    const res = await runAssistantQuery(
      { question: "Hvilke fag tok han på BI?", lang: "no" },
      { config: mockConfig }
    );
    assert.equal(res.category, "ANSWER");
    assert.match(res.answer, /EMM|Generative/i);
  });

  it("C09: got an A (EN)", async () => {
    const res = await runAssistantQuery(
      { question: "Did he get an A?", lang: "en" },
      { config: mockConfig }
    );
    assert.equal(res.category, "ANSWER");
    assert.match(res.answer, /Yes|A/i);
  });

  it("C10: credits question EN", async () => {
    const res = await runAssistantQuery(
      { question: "How many BI credits?", lang: "en" },
      { config: mockConfig }
    );
    assert.equal(res.category, "ANSWER");
    assert.match(res.answer, /105/);
  });

  it("C11: topic reset kontakt clears inherited topic", () => {
    const focus = resolveConversationFocus("Hvor finner jeg kontaktskjema?", { topicKey: "education" });
    assert.equal(focus, undefined);
  });

  it("C12: competence keeps separate topic", async () => {
    const res = await runAssistantQuery({ question: "Kjernekompetanse?", lang: "no" }, { config: mockConfig });
    assert.equal(res.category, "ANSWER");
    assert.match(res.answer, /kompetanse|profil|CV/i);
  });

  it("C13: education chain without Marius name turn 2", async () => {
    const first = await runAssistantQuery(
      { question: "Hva var karakterene hans?", lang: "no" },
      { config: mockConfig }
    );
    assert.equal(first.category, "ANSWER");
    const second = await runAssistantQuery(
      { question: "Har han fått A?", lang: "no", context: first.conversationFocus },
      { config: mockConfig }
    );
    assert.equal(second.category, "ANSWER");
    assert.match(second.answer, /Ja|A/i);
  });

  it("C14: when was it — education follow-up still grounded on grades list", async () => {
    const first = await runAssistantQuery(
      { question: "Har Marius fått A?", lang: "no" },
      { config: mockConfig }
    );
    const second = await runAssistantQuery(
      { question: "Hvilke karakterer?", lang: "no", context: first.conversationFocus },
      { config: mockConfig }
    );
    assert.equal(second.category, "ANSWER");
    assert.match(second.answer, /karakter|grade/i);
  });

  it("C15: Franzefoss employer chain unaffected", async () => {
    const first = await runAssistantQuery({ question: "Fortell om Franzefoss", lang: "no" }, { config: mockConfig });
    assert.equal(first.conversationFocus?.employerKey, "franzefoss");
    const second = await runAssistantQuery(
      { question: "Hva gjorde han der?", lang: "no", context: first.conversationFocus },
      { config: mockConfig }
    );
    assert.equal(second.category, "ANSWER");
    assert.match(second.answer, /Franzefoss/i);
  });

  it("C16: pizza stays off-scope", async () => {
    const res = await runAssistantQuery({ question: "Bestill pizza", lang: "no" }, { config: mockConfig });
    assert.notEqual(res.category, "ANSWER");
  });

  it("C17: fresh «I hvilke fag?» without context is still academic", async () => {
    const res = await runAssistantQuery({ question: "I hvilke fag?", lang: "no" }, { config: mockConfig });
    assert.equal(res.category, "ANSWER");
    assert.ok(res.sourceIds.includes("tab:cv:no"));
  });

  it("C18: Marius grades English", async () => {
    const res = await runAssistantQuery(
      { question: "What grades did Marius get?", lang: "en" },
      { config: mockConfig }
    );
    assert.equal(res.category, "ANSWER");
    assert.match(res.answer, /grade|GPA|documented/i);
  });

  it("C19: no OFF_TOPIC on short grade question", async () => {
    const res = await runAssistantQuery({ question: "Har Marius fått A?", lang: "no" }, { config: mockConfig });
    assert.notEqual(res.category, "OFF_TOPIC");
    assert.notEqual(res.category, "NOT_ON_SITE");
  });

  it("C20: English follow-up which courses with context", async () => {
    const first = await runAssistantQuery(
      { question: "Has he got an A?", lang: "en" },
      { config: mockConfig }
    );
    assert.equal(first.category, "ANSWER");
    const second = await runAssistantQuery(
      { question: "Which courses?", lang: "en", context: first.conversationFocus },
      { config: mockConfig }
    );
    assert.equal(second.category, "ANSWER");
    assert.match(second.answer, /course|grade|Strategic|Generative/i);
  });
});