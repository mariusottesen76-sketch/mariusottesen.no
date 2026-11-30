import type { LocalizedString, ProjectV2Record } from "./types";
import {
  portfolioDetailPrimaryLabel,
  portfolioOverviewPrimaryLabel,
  portfolioOverviewSecondaryLabel,
} from "./portfolio-explore-labels";
import {
  buildAccessCodeContactHref,
  buildProjectContactHref,
  CONTACT_QUERY_TEMA,
  type ContactQueryTema,
} from "../../lib/project-contact-query";
import { AI_DISCOVERY_ROW_METHOD_URL } from "../../lib/ai-discovery-brand";
import { AI_LAGET_TEAM_URL } from "../../lib/ai-laget-brand";
import { SMB_SALGSFLYT_DETAIL_ACCESS_NOTE } from "../../lib/smb-salgsflyt-brand";

export type ProjectCtaAction = {
  href?: string;
  label: LocalizedString;
  external?: boolean;
  disabled?: boolean;
  ariaLabel?: LocalizedString;
  opensVideoModal?: boolean;
  videoPoster?: string;
  /** Åpner site-wide assistent-chat (samme komponent som flytende knapp). */
  opensAssistantChat?: boolean;
  /** Brukes når chat-UI ikke er tilgjengelig (f.eks. deaktivert API). */
  assistantChatFallbackHref?: string;
};

export type ProjectCtaConfig = {
  primary: ProjectCtaAction;
  secondary?: ProjectCtaAction;
  tertiary?: ProjectCtaAction;
  note?: LocalizedString;
  demoBadge?: LocalizedString;
};

const labels = {
  explore: {
    no: "Utforsk prosjektet",
    en: "Explore project",
  },
  openSolution: {
    no: "Åpne løsningen",
    en: "Open the solution",
  },
  openPlatform: {
    no: "Åpne plattformen",
    en: "Open platform",
  },
  publishingPending: {
    no: "Publisering pågår",
    en: "Publishing in progress",
  },
  openAccessControlled: {
    no: "Åpne tilgangsstyrt løsning",
    en: "Open access-controlled solution",
  },
  requestAccess: {
    no: "Be om tilgangskode",
    en: "Request access code",
  },
  contactApplication: {
    no: "Ta kontakt om mulig anvendelse",
    en: "Contact me about potential use",
  },
  contactDemo: {
    no: "Ta kontakt om demonstrasjon",
    en: "Get in touch about a demonstration",
  },
  backToProjects: {
    no: "Tilbake til AI, prosjekter & utvikling",
    en: "Back to AI, Projects & Development",
  },
  contactShort: {
    no: "Ta kontakt",
    en: "Contact",
  },
} as const;

const conceptNote: LocalizedString = {
  no: "Løsningen er utviklet som konseptprototype og porteføljedemonstrasjon — ikke presentert som produksjonsklart system.",
  en: "The solution is developed as a concept prototype and portfolio demonstration — not presented as a production-ready system.",
};

const accessCodeNote: LocalizedString = {
  no: "Løsningen er tilgangsstyrt og utviklet som porteføljeprosjekt / lukket testflate — ikke presentert som ferdig kommersielt produkt.",
  en: "The solution is access-controlled and developed as a portfolio project / closed test environment — not presented as a finished commercial product.",
};

const eventPlannerDemoNote: LocalizedString = {
  no: "Demoen bruker et fiktivt virksomhetsarrangement og kan utforskes uten innlogging. Den viser blant annet Event Readiness, oppgaver, samarbeid, budsjett og Reise & opphold. Oppretting, redigering og samarbeid krever tilgang til private beta.",
  en: "The demo uses a fictional business event and can be explored without logging in. It shows among other things Event Readiness, tasks, collaboration, budget and Travel & accommodation. Creating, editing and collaboration require access to the private beta.",
};

function isEventPlannerWithDemo(project: ProjectV2Record): boolean {
  return project.slug === "event-planner" && Boolean(project.liveSolutionUrl);
}

function eventPlannerDemoAriaLabel(project: ProjectV2Record): LocalizedString {
  return {
    no: `Se ${project.title.no}-demo i ny fane`,
    en: `View ${project.title.en} demo in a new tab`,
  };
}

const openDemoNote: LocalizedString = {
  no: "Åpen konseptprototype med fiktive, sesjonsbaserte demodata. Endringer lagres ikke.",
  en: "Open concept prototype with fictional, session-based demo data. Changes are not saved.",
};

const openDemoBadge: LocalizedString = {
  no: "Åpen demo · Fiktive data · Endringer lagres ikke",
  en: "Open demo · Fictional data · Changes are not saved",
};

function isExternalProjectHref(href: string): boolean {
  return href.startsWith("http") || /\.(mov|mp4|webm|m4v)(\?|$)/i.test(href);
}

function contactHref(tema: ContactQueryTema, slug: string): string {
  return buildProjectContactHref(tema, slug);
}

const AI_CHATBOT_PROJECT_SLUG = "marius-digitale-ai-assistent";

function assistantHomeOpenQueryHref(): string {
  return `/?${new URLSearchParams({ openChat: "1" }).toString()}`;
}

function assistantChatCtaAction(
  project: ProjectV2Record,
  label: LocalizedString,
): ProjectCtaAction {
  return {
    label,
    opensAssistantChat: true,
    assistantChatFallbackHref:
      assistantHomeOpenQueryHref(),
    ariaLabel: {
      no: "Test AI-chatboten på mariusottesen.no",
      en: "Try the AI chatbot on mariusottesen.no",
    },
  };
}

function isAiChatbotPortfolioProject(project: ProjectV2Record): boolean {
  return project.slug === AI_CHATBOT_PROJECT_SLUG;
}

function secondaryContactTema(project: ProjectV2Record): ContactQueryTema {
  if (project.slug === "ai-value-lab-oslo" || project.slug === "psc-promo-video") {
    return CONTACT_QUERY_TEMA.samarbeid;
  }
  if (project.slug === "ai-faginnlegg-hub") {
    return CONTACT_QUERY_TEMA.samarbeid;
  }
  return CONTACT_QUERY_TEMA.anvendelse;
}

function isOpenDemoPlatform(project: ProjectV2Record): boolean {
  return (
    project.category === "strategic_platform" &&
    project.accessMode === "public" &&
    Boolean(project.liveSolutionUrl)
  );
}

function isPlatformLive(project: ProjectV2Record): boolean {
  if (!project.liveSolutionUrl) return false;
  if (project.isLive === false) return false;
  return true;
}

function externalPlatformAriaLabel(project: ProjectV2Record): LocalizedString {
  return {
    no: `Åpne ${project.title.no} i ny fane`,
    en: `Open ${project.title.en} in a new tab`,
  };
}

function openDemoExternalLabel(project: ProjectV2Record): LocalizedString {
  return (
    project.ctaLabels?.overviewSecondary ??
    project.ctaLabels?.detailPrimary ??
    portfolioDetailPrimaryLabel(project.slug) ??
    labels.openPlatform
  );
}

function openPlatformAction(project: ProjectV2Record): ProjectCtaAction {
  const liveUrl = project.liveSolutionUrl!;
  return {
    href: liveUrl,
    label: openDemoExternalLabel(project),
    external: true,
    ariaLabel: externalPlatformAriaLabel(project),
  };
}

function pendingPlatformAction(): ProjectCtaAction {
  return {
    label: labels.publishingPending,
    disabled: true,
  };
}

/** Primær på /prosjekter: alltid detaljside når den finnes (ikke live-løsning). */
const ACCESS_CODE_APP_SLUGS = new Set([
  "salgsflyt-sjekken",
  "ai-readiness-scan",
  "predictive-sales-coach",
  "flowsignal",
]);

function accessCodeAppDetailLabel(project: ProjectV2Record): LocalizedString {
  return (
    project.ctaLabels?.detailPrimary ??
    portfolioDetailPrimaryLabel(project.slug) ?? {
      no: "Åpne løsningen",
      en: "Open the solution",
    }
  );
}

function primaryOverviewAction(project: ProjectV2Record): ProjectCtaAction {
  if (project.playbackVideo) {
    return {
      href: project.playbackVideo.src,
      label: project.ctaLabels?.overviewPrimary ?? labels.explore,
      opensVideoModal: true,
      videoPoster: project.playbackVideo.poster,
    };
  }

  const href = project.detailDestination;
  return {
    href,
    label:
      project.ctaLabels?.overviewPrimary ??
      portfolioOverviewPrimaryLabel(project.slug) ??
      labels.explore,
    external: isExternalProjectHref(href),
  };
}

function secondaryOverviewAction(project: ProjectV2Record): ProjectCtaAction {
  if (isOpenDemoPlatform(project)) {
    return isPlatformLive(project) ? openPlatformAction(project) : pendingPlatformAction();
  }

  if (isAiChatbotPortfolioProject(project) && project.ctaLabels?.overviewSecondary) {
    return assistantChatCtaAction(project, project.ctaLabels.overviewSecondary);
  }

  if (project.ctaLabels?.overviewSecondary) {
    if (project.liveSolutionUrl && project.accessMode === "public") {
      return {
        href: project.liveSolutionUrl,
        label: project.ctaLabels.overviewSecondary,
        external: true,
      };
    }
    return {
      href: contactHref(secondaryContactTema(project), project.slug),
      label: project.ctaLabels.overviewSecondary,
    };
  }

  const liveUrl = project.liveSolutionUrl;

  const portfolioSecondary = portfolioOverviewSecondaryLabel(project);
  if (portfolioSecondary) {
    if (project.slug === "event-planner" && project.liveSolutionUrl) {
      return {
        href: project.liveSolutionUrl,
        label: portfolioSecondary,
        external: true,
        ariaLabel: eventPlannerDemoAriaLabel(project),
      };
    }
    const tema =
      project.accessMode === "access_code"
        ? CONTACT_QUERY_TEMA.tilgangskode
        : secondaryContactTema(project);
    const href =
      project.accessMode === "access_code"
        ? buildAccessCodeContactHref(project.slug)
        : contactHref(tema, project.slug);
    return { href, label: portfolioSecondary };
  }

  switch (project.accessMode) {
    case "access_code":
      return { href: buildAccessCodeContactHref(project.slug), label: labels.requestAccess };
    case "closed_demo":
      return { href: contactHref(CONTACT_QUERY_TEMA.demonstrasjon, project.slug), label: labels.contactDemo };
    case "public":
      return {
        href: liveUrl ?? project.detailDestination,
        label: project.ctaLabels?.overviewSecondary ?? labels.openSolution,
        external: Boolean(liveUrl),
      };
    case "external_destination":
      return { href: contactHref(CONTACT_QUERY_TEMA.anvendelse, project.slug), label: labels.contactApplication };
    case "concept":
    case "no_live_solution":
    default:
      return { href: contactHref(CONTACT_QUERY_TEMA.anvendelse, project.slug), label: labels.contactApplication };
  }
}

function primaryDetailAction(project: ProjectV2Record): ProjectCtaAction {
  if (isAiChatbotPortfolioProject(project)) {
    return assistantChatCtaAction(
      project,
      project.ctaLabels?.detailPrimary ?? {
        no: "Test AI-chatboten",
        en: "Try the AI chatbot",
      },
    );
  }

  if (isEventPlannerWithDemo(project)) {
    return {
      href: project.liveSolutionUrl!,
      label: project.ctaLabels?.detailPrimary ?? { no: "Se demo", en: "View demo" },
      external: true,
      ariaLabel: eventPlannerDemoAriaLabel(project),
    };
  }

  if (isOpenDemoPlatform(project)) {
    return isPlatformLive(project)
      ? {
          ...openPlatformAction(project),
          label:
            project.ctaLabels?.detailPrimary ??
            portfolioDetailPrimaryLabel(project.slug) ??
            labels.openPlatform,
        }
      : pendingPlatformAction();
  }

  const liveUrl = project.liveSolutionUrl;

  switch (project.accessMode) {
    case "access_code":
      if (liveUrl && ACCESS_CODE_APP_SLUGS.has(project.slug)) {
        return {
          href: liveUrl,
          label: accessCodeAppDetailLabel(project),
          external: true,
        };
      }
      if (project.slug === "event-planner" && liveUrl) {
        return {
          href: liveUrl,
          label: accessCodeAppDetailLabel(project),
          external: true,
          ariaLabel: eventPlannerDemoAriaLabel(project),
        };
      }
      return { href: buildAccessCodeContactHref(project.slug), label: labels.requestAccess };
    case "closed_demo":
      return { href: contactHref(CONTACT_QUERY_TEMA.demonstrasjon, project.slug), label: labels.contactDemo };
    case "public":
      return {
        href: liveUrl ?? project.detailDestination,
        label:
          project.ctaLabels?.detailPrimary ??
          portfolioDetailPrimaryLabel(project.slug) ??
          labels.openSolution,
        external: Boolean(liveUrl),
      };
    case "external_destination": {
      const href = liveUrl ?? project.detailDestination;
      return {
        href,
        label: project.externalDestinationLabel ?? project.ctaLabels?.overviewPrimary ?? labels.explore,
        external: isExternalProjectHref(href),
      };
    }
    case "concept":
    case "no_live_solution":
    default: {
      const tema =
        project.slug === "ai-value-lab-oslo" ? CONTACT_QUERY_TEMA.samarbeid : CONTACT_QUERY_TEMA.anvendelse;
      return {
        href: contactHref(tema, project.slug),
        label:
          project.ctaLabels?.detailPrimary ??
          portfolioDetailPrimaryLabel(project.slug) ??
          labels.contactApplication,
      };
    }
  }
}

function secondaryDetailAction(project: ProjectV2Record): ProjectCtaAction | undefined {
  if (isEventPlannerWithDemo(project)) {
    return {
      href: contactHref(CONTACT_QUERY_TEMA.anvendelse, project.slug),
      label: project.ctaLabels?.detailSecondary ?? { no: "Be om tilgang", en: "Request access" },
    };
  }

  if (isOpenDemoPlatform(project)) {
    return {
      href: contactHref(CONTACT_QUERY_TEMA.anvendelse, project.slug),
      label: project.ctaLabels?.detailSecondary ?? labels.contactApplication,
    };
  }

  const liveUrl = project.liveSolutionUrl;

  switch (project.accessMode) {
    case "access_code":
      if (ACCESS_CODE_APP_SLUGS.has(project.slug) || project.slug === "event-planner") {
        return { href: buildAccessCodeContactHref(project.slug), label: labels.requestAccess };
      }
      return liveUrl
        ? { href: liveUrl, label: labels.openAccessControlled, external: true }
        : undefined;
    case "public":
      if (project.slug === "row-solutions") {
        return { href: "/prosjekter", label: project.ctaLabels?.detailSecondary ?? labels.backToProjects };
      }
      if (project.slug === "row-julekalenderen-2026") {
        return {
          href: "/row-solutions",
          label: project.ctaLabels?.detailSecondary ?? {
            no: "Se Row Solutions-prosjektet",
            en: "See the Row Solutions project",
          },
        };
      }
      if (project.slug === "ai-laget") {
        return {
          href: AI_LAGET_TEAM_URL,
          label: project.ctaLabels?.detailSecondary ?? {
            no: "Les om laget på ai-laget.no",
            en: "Read about the team at ai-laget.no",
          },
          external: true,
        };
      }
      if (project.slug === "ai-discovery") {
        return {
          href: AI_DISCOVERY_ROW_METHOD_URL,
          label: project.ctaLabels?.detailSecondary ?? {
            no: "Se AI Discovery hos Row Solutions",
            en: "See AI Discovery at Row Solutions",
          },
          external: true,
        };
      }
      return {
        href: contactHref(CONTACT_QUERY_TEMA.anvendelse, project.slug),
        label: project.ctaLabels?.detailSecondary ?? labels.contactApplication,
      };
    case "closed_demo":
    case "concept":
    case "no_live_solution":
      return { href: "/prosjekter", label: labels.backToProjects };
    case "external_destination":
      return { href: "/prosjekter", label: labels.backToProjects };
    default:
      return { href: "/prosjekter", label: labels.backToProjects };
  }
}

function tertiaryDetailAction(project: ProjectV2Record): ProjectCtaAction | undefined {
  if (isEventPlannerWithDemo(project)) {
    return { href: "/prosjekter", label: labels.backToProjects };
  }
  if (isOpenDemoPlatform(project)) {
    return { href: "/prosjekter", label: labels.backToProjects };
  }
  if (project.slug === "ai-discovery") {
    return { href: "/prosjekter", label: labels.backToProjects };
  }
  if (project.slug === "row-julekalenderen-2026") {
    return {
      href: contactHref(CONTACT_QUERY_TEMA.anvendelse, project.slug),
      label: {
        no: "Diskuter et lignende prosjekt",
        en: "Discuss a similar project",
      },
    };
  }
  return undefined;
}

const salgsflytPilotNote: LocalizedString = {
  no: "Tilgangsstyrt diagnoseverktøy · utviklingsversjon. Tilgang med kode etter avtale — be om kode dersom du ikke har en ennå. Utviklet av Marius Ottesen Consulting (MOC).",
  en: "Access-controlled diagnostic tool · development version. Access with code by agreement — request a code if you do not have one yet. Developed by Marius Ottesen Consulting (MOC).",
};

function overviewNote(project: ProjectV2Record): LocalizedString | undefined {
  if (isEventPlannerWithDemo(project)) return eventPlannerDemoNote;
  if (isOpenDemoPlatform(project)) return openDemoNote;
  if (project.slug === "salgsflyt-sjekken") return salgsflytPilotNote;
  if (project.accessMode === "access_code") return accessCodeNote;
  if (project.category === "professional_initiative" || project.category === "video_communication") {
    return undefined;
  }
  if (project.accessMode === "concept" || project.accessMode === "no_live_solution") return conceptNote;
  return undefined;
}

function detailNote(project: ProjectV2Record): LocalizedString | undefined {
  if (project.slug === "salgsflyt-sjekken") return SMB_SALGSFLYT_DETAIL_ACCESS_NOTE;
  return overviewNote(project);
}

function overviewDemoBadge(project: ProjectV2Record): LocalizedString | undefined {
  if (isOpenDemoPlatform(project) && isPlatformLive(project)) return openDemoBadge;
  return undefined;
}

/** CTA-er på /prosjekter — to knapper: utforsk (primær) + plattform/kontakt (sekundær). */
export function buildProjectCta(project: ProjectV2Record): ProjectCtaConfig {
  return {
    primary: primaryOverviewAction(project),
    secondary: secondaryOverviewAction(project),
    note: overviewNote(project),
    demoBadge: overviewDemoBadge(project),
  };
}

/** Portefølje på /prosjekter — ingen repetisjon av demoforbehold under knappene. */
export function buildProjectPortfolioCta(project: ProjectV2Record): ProjectCtaConfig {
  const base = buildProjectCta(project);
  const omitDemoFootnotes = shouldOmitPortfolioCtaFootnotes(project);
  return {
    primary: base.primary,
    secondary: base.secondary,
    note: omitDemoFootnotes ? undefined : base.note,
    demoBadge: omitDemoFootnotes ? undefined : base.demoBadge,
  };
}

function shouldOmitPortfolioCtaFootnotes(project: ProjectV2Record): boolean {
  if (isOpenDemoPlatform(project)) return true;
  if (project.accessMode === "access_code") return true;
  if (project.accessMode === "concept" || project.accessMode === "no_live_solution") return true;
  if (isEventPlannerWithDemo(project)) return true;
  if (project.slug === "salgsflyt-sjekken") return true;
  return false;
}

/** CTA-er på project_v2-detaljsider — plattform/kontakt primær, støttende handlinger sekundær/tertiær. */
export function buildProjectDetailCta(project: ProjectV2Record): ProjectCtaConfig {
  return {
    primary: primaryDetailAction(project),
    secondary: secondaryDetailAction(project),
    tertiary: tertiaryDetailAction(project),
    note: detailNote(project),
    demoBadge: isOpenDemoPlatform(project) && isPlatformLive(project) ? openDemoBadge : undefined,
  };
}

function isPortfolioBackAction(action?: ProjectCtaAction): boolean {
  if (!action?.href || action.href !== "/prosjekter") return false;
  const { no, en } = action.label;
  return no === labels.backToProjects.no && en === labels.backToProjects.en;
}

/** Hero-CTA på detaljside — uten duplikat «tilbake til portefølje» (egen lenke over hero). */
export function projectDetailHeaderCta(config: ProjectCtaConfig): ProjectCtaConfig {
  return {
    primary: config.primary,
    secondary:
      config.secondary && !isPortfolioBackAction(config.secondary) ? config.secondary : undefined,
    note: config.note,
    demoBadge: config.demoBadge,
  };
}
