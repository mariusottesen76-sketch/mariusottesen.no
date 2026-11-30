import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  ASSISTANT_OPEN_EVENT,
  ASSISTANT_OPEN_QUERY_KEY,
  isAssistantOpenQueryValue,
  requestAssistantChatOpen,
  setAssistantChatWidgetMounted,
} from "./assistant-open-bridge";

describe("assistant-open-bridge", () => {
  it("recognises openChat query values", () => {
    assert.equal(isAssistantOpenQueryValue("1"), true);
    assert.equal(isAssistantOpenQueryValue("true"), true);
    assert.equal(isAssistantOpenQueryValue("false"), false);
    assert.equal(isAssistantOpenQueryValue(null), false);
  });

  it("requires browser window and mounted widget", () => {
    setAssistantChatWidgetMounted(false);
    assert.equal(requestAssistantChatOpen(), false);
    setAssistantChatWidgetMounted(true);
    if (typeof window === "undefined") {
      assert.equal(requestAssistantChatOpen(), false);
    } else {
      let fired = false;
      const handler = () => {
        fired = true;
      };
      window.addEventListener(ASSISTANT_OPEN_EVENT, handler);
      assert.equal(requestAssistantChatOpen(), true);
      assert.equal(fired, true);
      window.removeEventListener(ASSISTANT_OPEN_EVENT, handler);
    }
    setAssistantChatWidgetMounted(false);
  });

  it("exports stable query key", () => {
    assert.equal(ASSISTANT_OPEN_QUERY_KEY, "openChat");
  });
});