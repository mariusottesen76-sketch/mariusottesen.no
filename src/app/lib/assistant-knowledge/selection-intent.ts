import type { KnowledgeCategory } from "./types";
import { resolveSiteTabIntent, siteTabKeyToSelectionHint, type SiteTabKey } from "./site-tab-intent";
import type { Lang } from "../../LanguageContext";
import {
  isAuthorshipQuestion,
  isExplicitArticleTopicQuestion,
  isHiringQuestion,
  isValueCreationQuestion,
} from "./information-needs";
import {
  AI_PORTFOLIO_TOPIC,
  BOOK_TOPIC,
  CAREER_EMPLOYERS_TOPIC,
  CONTACT_TOPIC,
  EDUCATION_TOPIC,
  INSIGHT_TOPIC,
  MOC_TOPIC,
  REFERENCES_TOPIC,
  ROW_TOPIC,
  TARGET_ROLES_TOPIC,
} from "./information-theme";
import { isQuestionAboutMarius } from "./site-assistant-subject";

export type SelectionIntent = {
  preferredCategories: KnowledgeCategory[];
  /** Extra score for tab ids containing these segments, e.g. "experience", "results". */
  tabHints: string[];
  /** Substrings to match in project slugs (without id prefix). */
  projectSlugHints: string[];
  /** If set, boost exact manifest id prefix match. */
  bookOrHub?: "book" | "hub:articles" | "hub:projects";
};

const PROJECT_SLUG_PHRASES: Array<{ pattern: RegExp; slugParts: string[] }> = [
  { pattern: /\bpredictive\s+sales\s+coach\b/i, slugParts: ["predictive", "sales", "coach"] },
  { pattern: /\b(smb\s*)?salgsflyt/i, slugParts: ["smb", "salgsflyt"] },
  { pattern: /\bflowsignal\b/i, slugParts: ["flowsignal"] },
  { pattern: /\bbilagsassistent\b/i, slugParts: ["bilagsassistent"] },
  { pattern: /\bcontrol\s+tower\b/i, slugParts: ["control", "tower"] },
  { pattern: /\brow\s+solutions\b/i, slugParts: ["row", "solutions"] },
  { pattern: /\bai\s+readiness\b/i, slugParts: ["ai", "readiness"] },
  { pattern: /\bai\s+laget\b/i, slugParts: ["ai", "laget"] },
  { pattern: /\bverdiskiftet\b/i, slugParts: [] },
  { pattern: /\b(ai\s+transformation|atvr|value\s+realization)\b/i, slugParts: ["ai", "transformation", "value"] },
  { pattern: /\b(event\s+planner)\b/i, slugParts: ["event", "planner"] },
  { pattern: /\bai\s+discovery\b/i, slugParts: ["ai", "discovery"] },
  { pattern: /\b(value\s+lab|oslo)\b/i, slugParts: ["ai", "value", "lab"] },
  { pattern: /\b(bilags|arkitektur\s+beslutnings)/i, slugParts: ["arkitektur", "beslutningsstotte"] },
  { pattern: /\bmariusottesen\.?no|website\s+project\b/i, slugParts: ["mariusottesen"] },
  { pattern: /\b(dental|tannklinikk|skøyen)/i, slugParts: ["skoyenasen", "tannklinikk"] },
  { pattern: /\b(innsiktsagent|opportunity\s+agent)\b/i, slugParts: ["innsikts", "opportunity"] },
];

export function inferSelectionIntent(question: string, lang: Lang = "no"): SelectionIntent {
  const q = question.toLowerCase();
  const preferredCategories: KnowledgeCategory[] = [];
  const tabHints: string[] = [];
  let bookOrHub: SelectionIntent["bookOrHub"];
  const projectSlugHints: string[] = [];

  if (isQuestionAboutMarius(question) && !/\bmarius\b/i.test(question)) {
    if (EDUCATION_TOPIC.test(question)) {
      preferredCategories.unshift("career", "cv", "profile");
      tabHints.unshift("career", "cv", "home");
    } else if (CAREER_EMPLOYERS_TOPIC.test(question)) {
      preferredCategories.unshift("career", "experience", "cv");
      tabHints.unshift("career", "experience", "cv");
    } else if (TARGET_ROLES_TOPIC.test(question)) {
      preferredCategories.unshift("open_application", "profile", "cv");
      tabHints.unshift("open-application", "home", "cv");
    } else if (CONTACT_TOPIC.test(question)) {
      preferredCategories.unshift("contact", "consulting");
      tabHints.unshift("contact");
    } else if (REFERENCES_TOPIC.test(question)) {
      preferredCategories.unshift("references");
      tabHints.unshift("references");
    } else if (MOC_TOPIC.test(question)) {
      preferredCategories.unshift("consulting");
      tabHints.unshift("consulting");
    } else if (ROW_TOPIC.test(question)) {
      preferredCategories.unshift("project", "profile");
      projectSlugHints.push("row", "solutions");
    } else if (AI_PORTFOLIO_TOPIC.test(question)) {
      preferredCategories.unshift("project", "profile");
      tabHints.unshift("projects", "home");
    } else if (INSIGHT_TOPIC.test(question)) {
      preferredCategories.unshift("hub", "article");
      tabHints.unshift("articles");
      bookOrHub = "hub:articles";
    } else if (BOOK_TOPIC.test(question)) {
      preferredCategories.unshift("book");
      bookOrHub = "book";
    }
  }

  const siteTab = resolveSiteTabIntent(question, lang);
  if (siteTab) {
    tabHints.push(siteTabKeyToSelectionHint(siteTab.key));
    if (siteTab.key === "articles") {
      preferredCategories.push("hub", "article");
      bookOrHub = "hub:articles";
    } else if (siteTab.key === "projects") {
      preferredCategories.push("hub", "project");
      bookOrHub = "hub:projects";
    } else if (siteTab.key === "book") {
      preferredCategories.push("book");
      bookOrHub = "book";
    } else if (siteTab.key === "references") {
      preferredCategories.push("references");
    } else if (siteTab.key === "cv") {
      preferredCategories.push("cv");
    } else {
      const tabLike: SiteTabKey[] = [
        "home",
        "experience",
        "results",
        "consulting",
        "contact",
      ];
      if (tabLike.includes(siteTab.key)) {
        preferredCategories.push(siteTab.key === "home" ? "profile" : (siteTab.key as KnowledgeCategory));
      }
    }
  }

  if (/\b(erfaring|experience|franzefoss|norengros|arbeidsgiver|employer|lede\w*|leder\w*|p\/l|teamutvikling)\b/i.test(q)) {
    preferredCategories.push("career", "experience", "cv", "results");
    tabHints.push("career", "experience", "results", "cv");
  }
  if (
    /\b(lederfilosofi|lederstil|åpen\s+søknad|open\s+application|motivasjon|verdiskaping|value\s+creation|hvordan\s+leder)\b/i.test(
      q
    )
  ) {
    preferredCategories.push("open_application", "career", "profile");
    tabHints.push("open-application", "career", "home", "cv");
  }
  if (
    /\b(superstyrk\w*|signature\s+strength\w*|personal\s+strength\w*|leadership\s+strength\w*|sterke\s+sider|styrkeside\w*|hva\s+kjennetegner|egenskaper|god\s+på|good\s+at)\b/i.test(
      q
    )
  ) {
    preferredCategories.unshift("profile");
    tabHints.unshift("home");
  }
  if (/\b(kjernekompetanse|core\s+competenc\w*|kjerne\s+kompetanse|key\s+competenc\w*|leadership\s+competenc)\b/i.test(q)) {
    preferredCategories.unshift("profile");
    tabHints.unshift("home", "cv");
  }
  if (
    /\b(leder\w*|leader\w*|ledelse|leadership)\b/i.test(q) &&
    /\b(ai|ki|praktisk\s+ai|practical\s+ai)\b/i.test(q) &&
    /\b(bruk\w*|use[sd]?\b|verktøy|tool|som\s+leder)\b/i.test(q)
  ) {
    preferredCategories.push("profile", "project");
    tabHints.push("home", "projects");
  }
  if (/\b(stilling\w*|period\w*|mundipharma|pelagia|falck|assessit|hydro\s+texaco)\b/i.test(q)) {
    preferredCategories.unshift("career");
    tabHints.unshift("career");
  }
  if (/\b(resultat\w*|results?|proof\s+point|salgsvekst|growth)\b/i.test(q)) {
    preferredCategories.push("results", "experience");
    tabHints.push("results");
  }
  if (/\b(lederroller|roller|roles|stilling|stillinger)\b/i.test(q)) {
    preferredCategories.push("cv", "profile", "experience");
    tabHints.push("cv", "home");
  }
  if (
    /\b(personalansvar|personal\s+ansvar|people\s+(management|leadership|responsibility)|personal-\s*og\s+resultatansvar)\b/i.test(
      q
    )
  ) {
    preferredCategories.push("profile", "cv", "experience");
    tabHints.push("home", "cv", "experience");
  }
  if (isValueCreationQuestion(question)) {
    preferredCategories.push("profile", "results", "consulting", "experience");
    tabHints.push("home", "results", "consulting", "experience");
  }
  if (/\b(skaper\s+resultat|creates?\s+results?)\b/i.test(q)) {
    preferredCategories.unshift("profile", "results", "open_application");
    tabHints.unshift("home", "results", "cv");
  }
  if (/\b(row(\s+solutions|\s+consulting)?)\b/i.test(q) && /\b(hjelpe|help|hva|what|tilbyr|offer|si\s+om|say\s+about)\b/i.test(q)) {
    preferredCategories.unshift("project", "profile");
    projectSlugHints.push("row", "solutions");
  }
  if (/\b(enk\b|enkeltmannsforetak|enkeltpersonforetak|sole\s+proprietor)\b/i.test(q)) {
    preferredCategories.unshift("consulting");
    tabHints.unshift("consulting", "home");
  }
  if (/\b(gunnar|thomas\s+holm)\b/i.test(q) && !/\bmarius\s+og\s+thomas\b/i.test(q)) {
    preferredCategories.unshift("project");
    projectSlugHints.push("row", "solutions");
  }
  if (/\b(samarbeid|collaborat)\b/i.test(q) && /\b(marius|thomas|row)\b/i.test(q)) {
    preferredCategories.unshift("project", "consulting");
    projectSlugHints.push("row", "solutions");
  }
  if (/\b(kurs|foredrag|workshop|webinar|talk|presentation)\b/i.test(q)) {
    if (/\b(row(\s+solutions|\s+consulting)?)\b/i.test(q)) {
      preferredCategories.unshift("project");
      projectSlugHints.push("row", "solutions");
    } else if (/\b(marius|moc|han\b|he\b|holde|hold|kan\s+han)\b/i.test(q)) {
      preferredCategories.unshift("consulting", "contact");
      tabHints.unshift("consulting", "contact");
    }
  }
  if (isHiringQuestion(question)) {
    preferredCategories.push("profile", "cv", "experience", "results", "references");
    tabHints.push("home", "cv", "experience", "references");
  }
  if (isAuthorshipQuestion(question)) {
    preferredCategories.push("hub", "article", "book");
    tabHints.push("articles");
    bookOrHub = "hub:articles";
    if (/\bverdiskaping|verdiskiftet|value\s+creation\b/i.test(q)) {
      preferredCategories.unshift("book");
    }
  }
  if (isExplicitArticleTopicQuestion(question)) {
    preferredCategories.push("hub", "article");
    tabHints.push("articles");
    bookOrHub = "hub:articles";
  }
  if (
    /\b(hjelpe|hjelper|bidra|bistå|help)\b.*\b(virksomhet|bedrift|business|selskap|organisasjon|company|us)\b/i.test(
      q
    ) ||
    /\bhow\s+can\s+marius\s+help\b/i.test(q)
  ) {
    preferredCategories.push("consulting", "profile");
    tabHints.push("consulting", "home");
  }
  if (/\b(consulting|moc|rådgiv|advisory|coaching|workshop|crm|salgscoaching|konsulenttjenester|tjenester)\b/i.test(q)) {
    preferredCategories.push("consulting");
    tabHints.push("consulting");
  }
  if (
    /\b(praktiske?\s+ai|ai-løsninger|ai\s+solutions|practical\s+ai)\b/i.test(q) &&
    /\b(utvikle|bygge|kan\s+marius|develop|build|lage)\b/i.test(q)
  ) {
    preferredCategories.push("consulting", "results", "project");
    tabHints.push("consulting", "results", "projects");
  }
  if (/\b(kontakt\w*|contact\w*|skjema|collaboration|samarbeid|nå\s+marius|henvendelse|get\s+in\s+touch)\b/i.test(q)) {
    preferredCategories.push("contact", "consulting");
    tabHints.push("contact");
  }
  if (/\b(cv[\s-]?en|cven|cv\b|stilling|rekrutt|education|utdanning|utdannelse|c-level|ceo\s+role|curriculum|resume)\b/i.test(q)) {
    preferredCategories.push("cv", "experience");
    tabHints.push("cv");
  }
  if (
    /\b(karakter\w*|grade\w*|gpa|studiepoeng|credit\w*|siviløkonom|\bbi\b|utah|universitet\w*|akademisk\w*|academic|masterkurs)\b/i.test(
      q
    ) ||
    /\b(hvor\s+mange\s+a[\s-]?er|how\s+many\s+a'?s?\b|fått\s+a\b|got\s+(an?\s+)?a\b)/i.test(q) ||
    /\b(hva|what)\s+(studerte|studied).{0,30}\b(usa|utah|bi)\b/i.test(q)
  ) {
    preferredCategories.unshift("cv", "career");
    tabHints.unshift("cv", "career");
  }
  if (/\b(referanser|referanse(r|ne)?|references?|testimonials?|anbefaling(er)?|endorsements?)\b/i.test(q)) {
    preferredCategories.push("references");
    tabHints.push("references");
  }
  if (/\b(bok|book|verdiskiftet)\b/i.test(q)) {
    preferredCategories.push("book");
    bookOrHub = "book";
  }
  if (
    (/\b(faginnlegg|innsikt|insights|articles?\b|artikkel\b.*\b(om|about)|governance)\b/i.test(q) &&
      !/\bprosjekt/i.test(q)) ||
    tabHints.includes("articles")
  ) {
    preferredCategories.push("article", "hub");
    bookOrHub = "hub:articles";
  }
  if (/\b(prosjekt|projects|portefølje|portfolio|prosjekter)\b/i.test(q) && !/\b(strategi\s+og\s+gjennomføring)/i.test(q)) {
    preferredCategories.push("project", "hub");
    bookOrHub = bookOrHub ?? "hub:projects";
  }
  if (
    /\b(hvilke|which|what)\b/i.test(q) &&
    /\b(ai|verktøy|tools|apper|apps|prosjekter|projects)\b/i.test(q) &&
    /\b(utviklet|developed|bygget|built|laget|har\s+marius)\b/i.test(q)
  ) {
    preferredCategories.push("hub", "project");
    tabHints.push("projects");
    bookOrHub = bookOrHub ?? "hub:projects";
  }
  if (
    /\b(marius|hvem\s+er|who\s+is|kommersiell\s+leder|commercial\s+leadership)\b/i.test(q) &&
    tabHints.length === 0 &&
  !/\b(hvilke|which)\b.*\b(ai|prosjekt|project|verktøy|tools)\b/i.test(q)
  ) {
    preferredCategories.push("profile", "experience", "cv");
    tabHints.push("home");
  }
  if (/\b(strategi\s+og\s+gjennomføring)\b/i.test(q) && !/\bprosjektoppgave/i.test(q)) {
    preferredCategories.push("consulting", "profile");
    tabHints.push("consulting", "home");
  }

  for (const rule of PROJECT_SLUG_PHRASES) {
    if (rule.pattern.test(question)) {
      if (tabHints.includes("articles") && rule.slugParts.some((p) => /innsikt/i.test(p))) continue;
      preferredCategories.push("project");
      projectSlugHints.push(...rule.slugParts);
      if (/\bverdiskiftet\b/i.test(question)) bookOrHub = "book";
    }
  }

  return {
    preferredCategories: [...new Set(preferredCategories)],
    tabHints,
    projectSlugHints,
    bookOrHub,
  };
}

export function projectSlugMatches(slug: string, hints: string[]): boolean {
  if (hints.length === 0) return false;
  const norm = slug.toLowerCase();
  return hints.every((h) => norm.includes(h.toLowerCase()));
}