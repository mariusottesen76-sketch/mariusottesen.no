import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { buildCoreKnowledgeBundle } from "./build-core-knowledge";
import { getCareerPositions } from "../../data/career-facts";
import { CV_BI_TOTAL_DOCUMENTED_CREDITS } from "../../data/cv-fakta";
import { validateModelPayload } from "./validate-response";
import type { ModelReplyPayload } from "./assistant-types";
import { coreKnowledgeToSourceContexts } from "./build-core-knowledge";
import { buildExperimentSystemWithCoreKnowledge } from "./model-prompt";
import { anthropicSystemCharLength } from "./anthropic-caller";
import { PROMPT_CACHE_MIN_TOKENS_HINT } from "./assistant-config";

describe("09C core knowledge bundle", () => {
  for (const lang of ["no", "en"] as const) {
    it(`covers employers, education, MOC, Row, Norengros (${lang})`, () => {
      const bundle = buildCoreKnowledgeBundle(lang);
      const text = bundle.promptText.toLowerCase();
      assert.ok(bundle.sourceIds.length >= 12, "expected many core source IDs");
      assert.ok(text.includes("norengros"));
      assert.ok(text.includes("marius ottesen consulting") || text.includes("moc"));
      assert.ok(text.includes("row solutions"));
      assert.ok(bundle.promptText.includes(String(CV_BI_TOTAL_DOCUMENTED_CREDITS)) || text.includes("105"));
      for (const pos of getCareerPositions(lang).slice(0, 3)) {
        assert.ok(text.includes(pos.employer.toLowerCase()), `missing employer hint for ${pos.employer}`);
      }
      assert.ok(bundle.charCount > 15_000, `core KB should be substantial (${bundle.charCount} chars)`);
      assert.ok(bundle.estimatedTokens >= PROMPT_CACHE_MIN_TOKENS_HINT, "core block should exceed cache min hint");
    });
  }

  it("validation accepts citations from core KB without dynamic retrieval", () => {
    const bundle = buildCoreKnowledgeBundle("no");
    const core = coreKnowledgeToSourceContexts(bundle);
    const payload: ModelReplyPayload = {
      category: "ANSWER",
      answer: "Test med kilde fra kjernekunnskap.",
      sourceIds: ["career:cv-registry:no"],
    };
    const res = validateModelPayload(payload, [], "no", core);
    assert.equal(res.ok, true);
  });

  it("prompt caching structure places cache_control on stable system prefix", () => {
    const bundle = buildCoreKnowledgeBundle("no");
    const system = buildExperimentSystemWithCoreKnowledge("no", bundle.promptText, "focus: employer");
    assert.ok(Array.isArray(system));
    assert.equal(system[0]?.cache_control?.type, "ephemeral");
    assert.ok(system[0]!.text!.includes("CORE_KNOWLEDGE"));
    assert.ok(!system[1]?.cache_control, "session focus must not share cache breakpoint");
    assert.ok(anthropicSystemCharLength(system) > bundle.charCount);
  });
});