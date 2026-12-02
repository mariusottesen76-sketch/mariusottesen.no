import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  inferEmployerFromHistory,
  priorEmployerInTimeline,
  resolveConversationFocusWithHistory,
} from "./conversation-reference";
import type { AssistantHistoryMessage } from "./assistant-types";

describe("conversation-reference", () => {
  const franzefossTurn: AssistantHistoryMessage[] = [
    { role: "user", content: "Hva gjorde han før konsulentjobben?" },
    {
      role: "assistant",
      content:
        "Før MOC var Marius bl.a. salgssjef i Franzefoss Minerals med ansvar for salg og personalansvar.",
    },
  ];

  it("infers employer from latest assistant answer", () => {
    assert.equal(inferEmployerFromHistory(franzefossTurn), "franzefoss");
  });

  it("«før det?» after MOC answer targets Franzefoss", () => {
    const history: AssistantHistoryMessage[] = [
      { role: "user", content: "Hva jobber Marius med nå?" },
      {
        role: "assistant",
        content: "Han driver Marius Ottesen Consulting (MOC) med fokus på kommersiell utvikling og praktisk AI.",
      },
    ];
    const focus = resolveConversationFocusWithHistory("Og før det?", undefined, history);
    assert.equal(focus?.employerKey, "franzefoss");
  });

  it("personalansvar «der» keeps Franzefoss from history", () => {
    const focus = resolveConversationFocusWithHistory(
      "Hvor mange hadde han personalansvar for der?",
      undefined,
      franzefossTurn
    );
    assert.equal(focus?.employerKey, "franzefoss");
  });

  it("«og før det?» after Franzefoss thread moves to Norengros", () => {
    const focus = resolveConversationFocusWithHistory("Og før det?", undefined, franzefossTurn);
    assert.equal(focus?.employerKey, "norengros");
  });

  it("results follow-up scopes to active employer", () => {
    const history: AssistantHistoryMessage[] = [
      ...franzefossTurn,
      { role: "user", content: "Og før det?" },
      {
        role: "assistant",
        content:
          "Før Franzefoss var han salgssjef i Norengros, med dokumentert vekst i salgsvolum.",
      },
    ];
    const focus = resolveConversationFocusWithHistory(
      "Hvilke resultater oppnådde han i den perioden?",
      undefined,
      history
    );
    assert.equal(focus?.employerKey, "norengros");
    assert.equal(focus?.topicKey, "results");
  });

  it("priorEmployerInTimeline steps older", () => {
    assert.equal(priorEmployerInTimeline("moc"), "franzefoss");
    assert.equal(priorEmployerInTimeline("franzefoss"), "norengros");
  });

  it("client employerKey wins for scoped follow-up", () => {
    const focus = resolveConversationFocusWithHistory(
      "Hvor mange ansatte ledet han?",
      { employerKey: "nilfisk" },
      []
    );
    assert.equal(focus?.employerKey, "nilfisk");
  });
});