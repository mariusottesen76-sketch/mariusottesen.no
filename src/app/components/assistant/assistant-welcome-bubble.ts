/** Én velkomst per besøksøkt (sessionStorage). */
export const ASSISTANT_WELCOME_SESSION_KEY = "marius-assistant-welcome-seen-v1";

/** Forsinkelse før diskret velkomst (ms). */
export const ASSISTANT_WELCOME_DELAY_MS = 2_500;

export function readWelcomeDismissedInSession(
  storage: Pick<Storage, "getItem"> | null | undefined
): boolean {
  if (!storage) return true;
  return storage.getItem(ASSISTANT_WELCOME_SESSION_KEY) === "1";
}

export function markWelcomeSeenInSession(storage: Pick<Storage, "setItem"> | null | undefined): void {
  try {
    storage?.setItem(ASSISTANT_WELCOME_SESSION_KEY, "1");
  } catch {
    /* private mode / quota */
  }
}

export function shouldRenderWelcomeTeaser(opts: {
  chatOpen: boolean;
  dismissedInSession: boolean;
  teaserTimedIn: boolean;
}): boolean {
  return !opts.chatOpen && !opts.dismissedInSession && opts.teaserTimedIn;
}