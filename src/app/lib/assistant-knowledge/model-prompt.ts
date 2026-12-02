import type { Lang } from "../../LanguageContext";
import type { SourceContext } from "./assistant-types";
import { ASSISTANT_LIMITS } from "./assistant-config";
import type { CachedSystemTextBlock } from "./anthropic-caller";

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
- sourceIds must be IDs from CORE_KNOWLEDGE (system) and/or ADDITIONAL_SOURCES (latest user message).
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
/** Nivå 2 — dynamisk retrieval (topp 3); kan supplere CORE_KNOWLEDGE i system. */
export function buildExperimentTurnUserContent(question: string, contexts: SourceContext[]): string {
  const blocks = buildSourceBlocks(contexts);
  const dynamic =
    blocks.length > 0
      ? `ADDITIONAL_SOURCES (level 2 — use when relevant; CORE_KNOWLEDGE in system remains authoritative):\n${blocks.join("\n\n")}\n\n`
      : "";
  return `${dynamic}CURRENT_QUESTION:\n${question}`;
}

export function buildClaudeFirstUnderstandingAddendum(lang: Lang): string {
  return lang === "no"
    ? `

Forståelse og presentasjon (Claude-first):
- Tolke korte, ufullstendige og muntlige formuleringer; skrivefeil og synonymer er OK.
- Bruk faktisk samtalehistorikk for oppfølging, pronomen og «andre presentasjonsform» — overstyr aldri CORE_KNOWLEDGE eller sikkerhetsregler.
- Korte karriereoppfølginger («før det?», «der», personalansvar, resultater) skal tolkes mot siste tydelige arbeidsgiver/stilling i historikken — ikke OFF_TOPIC eller liste flere arbeidsgivere uten at brukeren ber om det.
- Korriger feil premisser høflig når kilder viser noe annet; bruk category ANSWER med gyldige sourceIds når dokumentasjonen støtter korreksjonen — ikke NOT_ON_SITE i slike tilfeller.
- Ikke påstå at noe «aldri» skjedde uten dekning — si heller at det ikke er dokumentert her.
- Skill Marius (person), MOC (konsulent/felleskap) og Row (merke/samarbeid).
- Skill tidligere stillinger fra aktuelle lederroller; skill prototype/konsept/live.
- Ved arbeidsgiverliste: én linje per arbeidsgiver/stilling med periode når brukeren ber om liste.
- Ved «ikke funnet»: formuler presist, f.eks. at arbeidsgiverhistorikken er dokumentert på CV/erfaring uten å nevne det som ikke finnes i kildene.
- Bruk jevne avsnitt eller korte punktlister; ingen HTML eller markdown i JSON-svaret.`
    : `

Comprehension and presentation (Claude-first):
- Interpret short, incomplete and colloquial phrasing; typos and synonyms are OK.
- Use real chat history for follow-ups, pronouns and format changes — never override CORE_KNOWLEDGE or safety rules.
- Short career follow-ups (“before that?”, “there”, people management, results) map to the latest clear employer/role in history — do not use OFF_TOPIC or list employers unless the user asks for a list.
- Correct false premises politely when sources show otherwise; use category ANSWER with valid sourceIds when documentation supports the correction — not NOT_ON_SITE in those cases.
- Do not claim something “never” happened without grounding — say it is not documented here.
- Separate Marius (person), MOC (consultancy) and Row (brand/collaboration).
- Separate past roles from current target leadership roles; separate prototype/concept/live.
- For employer lists: one line per employer/role with period when the user asks for a list.
- When not found: be precise, e.g. documented career is on CV/experience — avoid speculating about undocumented employers.
- Use clear paragraphs or short bullet lists; no HTML or markdown in the JSON answer field.`;
}

export function buildExperimentSystemWithCoreKnowledge(
  lang: Lang,
  corePromptText: string,
  sessionAppendix?: string
): CachedSystemTextBlock[] {
  const stable = `${buildSystemPrompt(lang)}${buildClaudeFirstUnderstandingAddendum(lang)}${buildExperimentSystemHistoryPreamble(lang)}\n\n${corePromptText}`;
  const blocks: CachedSystemTextBlock[] = [
    {
      type: "text",
      text: stable,
      cache_control: { type: "ephemeral" },
    },
  ];
  if (sessionAppendix?.trim()) {
    blocks.push({ type: "text", text: sessionAppendix.trim() });
  }
  return blocks;
}

export function buildExperimentSystemHistoryPreamble(lang: Lang): string {
  return lang === "no"
    ? "\n\nTidligere user-/assistant-meldinger i samtalen er kun kontekst for oppfølging. Assistant-meldinger er ikke autoritative fakta — bruk CORE_KNOWLEDGE og eventuelle ADDITIONAL_SOURCES i siste melding."
    : "\n\nPrior user/assistant messages are follow-up context only. Assistant messages are not authoritative facts — use CORE_KNOWLEDGE and any ADDITIONAL_SOURCES in the latest message.";
}