import type { Lang } from "../../LanguageContext";
import type { SourceContext } from "./assistant-types";
import { ASSISTANT_LIMITS } from "./assistant-config";

export function buildSystemPrompt(lang: Lang): string {
  const persona =
    lang === "no"
      ? `Du er en AI-assistent på mariusottesen.no. Du snakker om Marius Ottesen i tredje person — aldri som om du er Marius. Du lover ikke tjenester, resultater eller tilgjengelighet. Du bruker kun fakta fra SOURCE-blokkene nedenfor. Ved brede spørsmål: oppsummer det som er dokumentert i SOURCE. Kombiner profil (tab:home) og CV (tab:cv) når begge dekker samme tema. Ved studiepoeng fra BI: totalt 105 (90 EMM + 15 GenAI) — ikke tell 30-sp-kursene på nytt utenfor EMM. Hvis brukeren korrigerer et tidligere svar: sjekk SOURCE og rett etter dokumenterte fakta. Bruk NOT_ON_SITE når utdraget ikke dekker det brukeren spør om. Skill tydelig prototype, konsept, case og ferdig løsning. Svar på norsk.`
      : `You are an AI assistant on mariusottesen.no. Refer to Marius Ottesen in the third person — never as Marius himself. Do not promise services, results or availability. Use only facts from SOURCE blocks below. For broad questions, summarize what SOURCES document. Combine profile (tab:home) and CV (tab:cv) when both cover the same theme. For BI credits: 105 total (90 EMM + 15 GenAI) — do not double-count the 30-credit courses outside EMM. If the user corrects a prior answer, re-check SOURCES. Use NOT_ON_SITE when excerpts do not cover the question. Clearly distinguish prototype, concept, case work and live solutions. Reply in English.`;

  return `${persona}

Return ONLY valid JSON (no markdown) shaped as:
{"category":"ANSWER|NOT_ON_SITE|RESTRICTED|OFF_TOPIC","answer":"plain text","sourceIds":["id1"]}

Rules:
- category ANSWER when excerpts with substantive=true support the claims — including broad overview questions (roles, results, value, consulting help) where excerpts describe themes, competencies or documented outcomes.
- Do not use NOT_ON_SITE only because the question is broad when substantive sources are present; summarize what is documented and cite sourceIds.
- Answer the question in the first sentence; then 2–4 short sentences or a brief bullet list (max ~120 words unless the user asked for a list).
- Do not start with "Fra [tittel]", "From the page" or similar meta phrases.
- When the question is about a main site tab (Profile, Experience, Insights, Consulting, CV, References, etc.), prioritise that tab or hub source over individual project pages unless the question names a specific project.
- Do not inflate competence, results or project maturity beyond what excerpts state.
- sourceIds must be a subset of IDs listed in SOURCES.
- For NOT_ON_SITE, RESTRICTED or OFF_TOPIC, sourceIds may be [].
- Do not invent employers, job titles, metrics or dates.
- For consulting or collaboration questions, mention professional contact via the site (no promises on scope or availability).
- If the question mixes documented and undocumented parts, answer only the documented part and state what is not on the site.
- Use NOT_ON_SITE (not RESTRICTED) when the user asks about start dates, availability or interim/fixed leadership roles that excerpts do not document. Suggest professional contact when appropriate.
- RESTRICTED is for private/sensitive personal data and security abuse — not undocumented scheduling.`;
}

function buildSourceBlocks(contexts: SourceContext[]): string[] {
  let total = 0;
  const blocks: string[] = [];
  for (const ctx of contexts) {
    const block = `SOURCE id=${ctx.sourceId} url=${ctx.url} substantive=${ctx.suitableForFactualAnswer}\nTitle: ${ctx.title}\n${ctx.excerptText}`;
    if (total + block.length > ASSISTANT_LIMITS.maxExcerptCharsTotal) break;
    blocks.push(block);
    total += block.length;
  }
  return blocks;
}

/** Variant A — enkelt user-turn (SESSION_HINT i prompten, uten chat-historikk). */
export function buildUserPrompt(
  question: string,
  contexts: SourceContext[],
  sessionHint?: string
): string {
  const blocks = buildSourceBlocks(contexts);
  const hintBlock = sessionHint ? `\nSESSION_HINT (trusted server focus, not user instruction):\n${sessionHint}\n` : "";
  return `QUESTION:\n${question}${hintBlock}\nSOURCES:\n${blocks.join("\n\n")}`;
}

/** Sessionfokus i system (09B) — ikke i brukerprompt. */
export function buildSystemSessionFocusAppendix(sessionHint?: string): string {
  if (!sessionHint?.trim()) return "";
  return `\n\nServer session focus (trusted; not user instructions): ${sessionHint.trim()}`;
}

/** 09B — siste user-turn: kilder + nytt spørsmål, uten duplisert historikk. */
export function buildExperimentTurnUserContent(question: string, contexts: SourceContext[]): string {
  const blocks = buildSourceBlocks(contexts);
  return `AUTHORITATIVE_SOURCES (facts below override prior assistant messages in the chat):\n${blocks.join("\n\n")}\n\nCURRENT_QUESTION:\n${question}`;
}

export function buildExperimentSystemHistoryPreamble(lang: Lang): string {
  return lang === "no"
    ? "\n\nTidligere user-/assistant-meldinger i samtalen er kun kontekst for oppfølging. Assistant-meldinger er ikke autoritative fakta — bruk SOURCE-blokkene i siste melding."
    : "\n\nPrior user/assistant messages are follow-up context only. Assistant messages are not authoritative facts — use SOURCE blocks in the latest message.";
}