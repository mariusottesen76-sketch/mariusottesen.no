import assert from "node:assert/strict";
import { describe, it } from "node:test";
import type { Lang } from "../../LanguageContext";
import { CV_BI_TOTAL_DOCUMENTED_CREDITS } from "../../data/cv-fakta";
import { getDistinctEmployers } from "../../data/career-facts";
import { formatMergedCoreCompetenceBlock, CV_PDF_CORE_COMPETENCE } from "../../data/competence-facts";
import { runAssistantQuery } from "./assistant-service";
import { expandSourceIdsForQuestion } from "./companion-source-ids";
import { lookupKnowledgeSource } from "./lookup";
import { selectRelevantSourceIds } from "./source-selection";

const mockConfig = {
  chatEnabled: true,
  apiKeyConfigured: true,
  model: "claude-haiku-4-5-20251001",
};

const EDUCATION_QUESTIONS: Array<{ q: string; lang: Lang }> = [
  { q: "Hvilke karakterer har Marius fått?", lang: "no" },
  { q: "Har han fått A?", lang: "no" },
  { q: "Hvor mange A-er har han?", lang: "no" },
  { q: "Hva var GPA-en hans?", lang: "no" },
  { q: "Hvilke fag tok han på BI?", lang: "no" },
  { q: "Hvor mange studiepoeng har han fra BI?", lang: "no" },
  { q: "What was his GPA at the University of Utah?", lang: "en" },
];

const COMPETENCE_QUESTIONS: Array<{ q: string; lang: Lang }> = [
  { q: "Kjernekompetanse?", lang: "no" },
  { q: "Hva er Marius' kjernekompetanse?", lang: "no" },
  { q: "What is his core competency?", lang: "en" },
];

describe("08P — CV education in assistant knowledge", () => {
  it("exposes education, competence merge and career inventory in excerpts", () => {
    for (const lang of ["no", "en"] as const) {
      const cv = lookupKnowledgeSource(lang === "no" ? "tab:cv:no" : "tab:cv:en");
      const home = lookupKnowledgeSource(lang === "no" ? "tab:home:no" : "tab:home:en");
      const exp = lookupKnowledgeSource(lang === "no" ? "tab:experience:no" : "tab:experience:en");
      assert.equal(cv.ok, true);
      assert.equal(home.ok, true);
      assert.equal(exp.ok, true);
      if (!cv.ok || !home.ok || !exp.ok) return;

      const cvText = cv.excerpt.text.toLowerCase();
      const homeText = home.excerpt.text.toLowerCase();

      assert.match(cvText, /generative ai for business/);
      assert.match(cvText, /3[,.]78/);
      assert.match(cvText, /franzefoss/);
      assert.match(cvText, /falck nutec/);
      assert.match(cvText, /meddrop/);
      assert.match(cvText, /06\.2026|june 2026/);
      assert.match(cvText, /kjernekompetanse|core competen/);
      assert.match(cvText, /rekruttering|recruitment/);
      assert.equal(CV_BI_TOTAL_DOCUMENTED_CREDITS, 105);
      assert.ok(cvText.includes("105"));
      assert.match(cvText, /uten dobbeltelling|no double counting/i);

      assert.match(homeText, /kjernekompetanse \(profil\)|core competen/);
      assert.match(homeText, /samlet fra profil|combined from profile/);
      assert.ok(!cvText.includes("gift, to barn"));
    }
  });

  it("merged competence includes CV PDF themes beyond profile", () => {
    const no = formatMergedCoreCompetenceBlock("no").toLowerCase();
    for (const theme of CV_PDF_CORE_COMPETENCE.no) {
      const fragment = theme.split(",")[0]?.toLowerCase() ?? "";
      assert.ok(no.includes(fragment.slice(0, 12)), theme);
    }
  });

  it("routes education questions to tab:cv first", () => {
    for (const { q, lang } of EDUCATION_QUESTIONS) {
      const ids = selectRelevantSourceIds(q, lang, 5);
      const cvId = lang === "no" ? "tab:cv:no" : "tab:cv:en";
      const careerId = lang === "no" ? "career:cv-registry:no" : "career:cv-registry:en";
      assert.ok(
        ids.includes(cvId) || ids.includes(careerId),
        `${q} → ${ids.join(", ")}`
      );
    }
  });

  it("companion sources add profile + cv for competence questions", () => {
    for (const { q, lang } of COMPETENCE_QUESTIONS) {
      const ids = expandSourceIdsForQuestion(q, lang, selectRelevantSourceIds(q, lang, 3));
      assert.ok(ids.includes(lang === "no" ? "tab:home:no" : "tab:home:en"));
      assert.ok(ids.includes(lang === "no" ? "tab:cv:no" : "tab:cv:en"));
    }
  });

  it("career-facts lists all distinct employers including early career", () => {
    const employers = getDistinctEmployers("no");
    assert.ok(employers.length >= 10);
    assert.ok(employers.some((e) => /meddrop/i.test(e)));
    assert.ok(employers.some((e) => /falck/i.test(e)));
  });
});

describe("08P — grounded pipeline (no live model)", () => {
  it("returns documented grades for grade questions", async () => {
    const res = await runAssistantQuery(
      { question: "Hvor mange A-er har han?", lang: "no" },
      { config: mockConfig }
    );
    assert.equal(res.category, "ANSWER");
    assert.match(res.answer, /105|A/i);
    assert.ok(res.sourceIds.includes("tab:cv:no"));
  });

  it("corrects prior undocumented claim about grades", async () => {
    const res = await runAssistantQuery(
      {
        question: "Du sa tidligere at karakterene ikke var dokumentert. Stemmer det?",
        lang: "no",
      },
      { config: mockConfig }
    );
    assert.equal(res.category, "ANSWER");
    assert.match(res.answer, /dokumentert|ikke «ikke dokumentert»/i);
    assert.ok(res.sourceIds.includes("tab:cv:no"));
  });

  it("broad competence uses merged profile+cv sources", async () => {
    const res = await runAssistantQuery(
      { question: "Kjernekompetanse?", lang: "no" },
      { config: mockConfig }
    );
    assert.equal(res.category, "ANSWER");
    assert.match(res.answer, /profil|CV|kommersiell/i);
    assert.ok(res.sourceIds.includes("tab:home:no"));
    assert.ok(res.sourceIds.includes("tab:cv:no"));
  });
});