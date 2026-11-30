import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  ASSISTANT_WELCOME_SESSION_KEY,
  markWelcomeSeenInSession,
  readWelcomeDismissedInSession,
  shouldRenderWelcomeTeaser,
} from "./assistant-welcome-bubble";

describe("assistant welcome bubble (08R)", () => {
  it("stores dismissal once per session", () => {
    const bag = new Map<string, string>();
    const storage = {
      getItem: (k: string) => bag.get(k) ?? null,
      setItem: (k: string, v: string) => {
        bag.set(k, v);
      },
    };
    assert.equal(readWelcomeDismissedInSession(storage), false);
    markWelcomeSeenInSession(storage);
    assert.equal(storage.getItem(ASSISTANT_WELCOME_SESSION_KEY), "1");
    assert.equal(readWelcomeDismissedInSession(storage), true);
  });

  it("only renders when timed in, not dismissed, chat closed", () => {
    assert.equal(
      shouldRenderWelcomeTeaser({ chatOpen: false, dismissedInSession: false, teaserTimedIn: true }),
      true
    );
    assert.equal(
      shouldRenderWelcomeTeaser({ chatOpen: true, dismissedInSession: false, teaserTimedIn: true }),
      false
    );
    assert.equal(
      shouldRenderWelcomeTeaser({ chatOpen: false, dismissedInSession: true, teaserTimedIn: true }),
      false
    );
    assert.equal(
      shouldRenderWelcomeTeaser({ chatOpen: false, dismissedInSession: false, teaserTimedIn: false }),
      false
    );
  });
});