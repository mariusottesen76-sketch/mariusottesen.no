/** Delt åpning av site-wide assistent-chat — uten DOM-simulering. */

export const ASSISTANT_OPEN_EVENT = "marius:assistant-chat-open";
export const ASSISTANT_OPEN_QUERY_KEY = "openChat";

let chatWidgetMounted = false;

export function setAssistantChatWidgetMounted(mounted: boolean): void {
  chatWidgetMounted = mounted;
}

export function isAssistantOpenQueryValue(value: string | null): boolean {
  if (!value) return false;
  return value === "1" || value.toLowerCase() === "true";
}

export function requestAssistantChatOpen(): boolean {
  if (typeof window === "undefined") return false;
  if (!chatWidgetMounted) return false;
  window.dispatchEvent(new CustomEvent(ASSISTANT_OPEN_EVENT));
  return true;
}

export function consumeAssistantOpenFromLocation(): boolean {
  if (typeof window === "undefined") return false;
  const params = new URLSearchParams(window.location.search);
  if (!isAssistantOpenQueryValue(params.get(ASSISTANT_OPEN_QUERY_KEY))) return false;
  params.delete(ASSISTANT_OPEN_QUERY_KEY);
  const qs = params.toString();
  const next = `${window.location.pathname}${qs ? `?${qs}` : ""}${window.location.hash}`;
  window.history.replaceState({}, "", next);
  return true;
}