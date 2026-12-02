import type { AssistantRuntimeConfig } from "./assistant-config";

/** Server-only: ASSISTANT_ARCH=a|b|c (default a). */
export type AssistantArchitecture = "a" | "b" | "c";

export const ASSISTANT_ARCH_ENV = "ASSISTANT_ARCH" as const;

/** Legacy env — maps to C when ARCH unset. */
export const ASSISTANT_EXPERIMENT_ENV = "ASSISTANT_EXPERIMENT" as const;

export function resolveAssistantArchitecture(env: NodeJS.ProcessEnv = process.env): AssistantArchitecture {
  const raw = env.ASSISTANT_ARCH?.trim().toLowerCase();
  if (raw === "a" || raw === "b" || raw === "c") return raw;
  const legacy = env.ASSISTANT_EXPERIMENT?.trim().toLowerCase();
  if (legacy === "09b" || legacy === "09-claude-first") return "c";
  return "a";
}

export function isClaudeFirstArchitecture(arch: AssistantArchitecture): boolean {
  return arch === "b" || arch === "c";
}

export function usesCoreKnowledgeBundle(arch: AssistantArchitecture): boolean {
  return isClaudeFirstArchitecture(arch);
}

export function usesConversationHistoryPipeline(arch: AssistantArchitecture): boolean {
  return isClaudeFirstArchitecture(arch);
}

export function usesDynamicRetrievalInModel(arch: AssistantArchitecture): boolean {
  return arch === "a" || arch === "c";
}

/** Om ordinære grounded/deterministiske svar skal hoppes over før modell. */
export function bypassOrdinaryDeterministicHandlers(arch: AssistantArchitecture): boolean {
  return isClaudeFirstArchitecture(arch);
}

/** Post-model excerpt/authoritative fallbacks skjuler benchmark — kun A. */
export function allowPostModelDeterministicFallbacks(arch: AssistantArchitecture): boolean {
  return arch === "a";
}

/** 09F — begrenset valideringsgjenoppretting for Claude-first (B/C) i produksjon. */
export function allowValidationRecoveryFallbacks(arch: AssistantArchitecture): boolean {
  return isClaudeFirstArchitecture(arch);
}

export function architectureFromConfig(config: AssistantRuntimeConfig): AssistantArchitecture {
  return config.architecture ?? "a";
}

/**
 * 09D — klassifisering av pre-model handlers (dokumentasjon / eval).
 * Beholdes alltid: sikkerhet, policy, teknisk deaktivert, validering etter modell.
 */
export const DETERMINISTIC_HANDLERS_09D = {
  retainedInBAndC: [
    "classifyQuestionPreModel (OFF_TOPIC, RESTRICTED, misbruk)",
    "question length / invalid request",
    "sanitizeConversationHistory (B/C)",
    "tryGroundedPublicContactAnswer (kontaktveiledning)",
    "navigationAnswer / isNavigationQuestion (navigasjon til godkjente URL-er)",
    "chatEnabled / apiKeyConfigured / technicalFailure",
    "validateModelPayload + urlsForSourceIds",
  ],
  bypassedInBAndC: [
    "tryGroundedRoleHistoryAnswer",
    "tryGroundedRoleFitAnswer",
    "tryGroundedEmployerContextAnswer",
    "tryAuthoritativeGroundedAnswer (pre-model)",
    "tryTabSectionOverviewAnswer",
    "tryReferencesBriefAnswer",
    "trySimpleConsultingOfferingAnswer",
    "tryGroundedFactualAnswer",
    "tryGroundedCareerAnswer",
    "shouldAnswerConservatively gate",
    "tryBookTopicAnswer",
    "tryGroundedAuthorshipAnswer",
    "tryGroundedOverviewAnswer (pre-model)",
    "substantive.length===0 early NOT_ON_SITE",
  ],
  variantBOnly: ["selectRelevantSourceIds / ADDITIONAL_SOURCES (ingen nivå-2 i user-turn)"],
  variantC: ["selectRelevantSourceIds + ADDITIONAL_SOURCES (maks 3, eksisterende grenser)"],
} as const;