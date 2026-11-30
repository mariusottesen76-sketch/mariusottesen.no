import type { ProjectFagPerspektivLink, ProjectRelevantSurface } from "./types";
import { BOK_ROUTE } from "../bok-prosjekt-innhold";
import { ROW_JULEKALENDER_LIVE_URL, ROW_SOLUTIONS_LIVE_URL } from "../../lib/row-solutions-brand";

type Link = ProjectFagPerspektivLink;

const detailOnly: ProjectRelevantSurface[] = ["detail"];
const overviewOnly: ProjectRelevantSurface[] = ["overview"];

function art(
  slug: string,
  label: { no: string; en: string },
  surfaces?: ProjectRelevantSurface[],
): Link {
  return { href: `/faginnlegg/${slug}`, label, surfaces };
}

function proj(
  path: string,
  label: { no: string; en: string },
  surfaces?: ProjectRelevantSurface[],
): Link {
  return { href: path, label, surfaces };
}

function ext(
  href: string,
  label: { no: string; en: string },
  surfaces?: ProjectRelevantSurface[],
): Link {
  return { href, label, external: true, surfaces };
}

function bookLink(label: { no: string; en: string }, surfaces?: ProjectRelevantSurface[]): Link {
  return { href: BOK_ROUTE.no, label, surfaces: surfaces ?? detailOnly };
}

const BOK_RELEVANT_STANDARD = {
  no: "VerdisKIftet – ferdigskrevet manus, faglig testlesing →",
  en: "VerdisKIftet – manuscript completed, expert review →",
} as const;

const BOK_RELEVANT_NETTSIDE = {
  no: "VerdisKIftet – komplett manus, 17 kapitler →",
  en: "VerdisKIftet – complete manuscript, 17 chapters →",
} as const;

/**
 * Redaksjonelt kuraterte «Relevant videre»-lenker per prosjektslug (v2).
 * Ved nye artikler: se .cursor/rules/relevant-videre-nye-artikler.mdc
 */
export const RELEVANT_VIDERE_BY_PROJECT_SLUG: Record<string, Link[]> = {
  "control-tower": [
    art("control-tower-operasjon-kommers-2026-07", {
      no: "Når operasjon og kommers må styres sammen →",
      en: "When operations and commercial must be governed together →",
    }),
    art("control-tower-verdikjede-ledelse-2026-08", {
      no: "Når du som leder ikke eier hele verdikjeden →",
      en: "When you as a leader do not own the entire value chain →",
    }),
    art("fra-data-til-beslutning-2026-09", {
      no: "Fra data til beslutning →",
      en: "From data to decision →",
    }, detailOnly),
    art("det-virksomheten-enna-ikke-ser-2026-09", {
      no: "Det virksomheten ennå ikke ser →",
      en: "What the organisation has not yet seen →",
    }, detailOnly),
  ],
  "ai-transformation-value-realization": [
    art("ai-transformation-value-realization-strand-2026-07", {
      no: "Fra strandidé til AI-plattform →",
      en: "From beach idea to AI platform →",
    }),
    art("skalar-innovasjon-ideer-verdi-2026-10", {
      no: "Innovasjon: fra idé til varig verdi →",
      en: "Innovation: from idea to lasting value →",
    }, detailOnly),
    art("praktisk-oppskrift-skalering-01", {
      no: "Fra pilot til skalering – praktisk oppskrift for ledere →",
      en: "From pilot to scale – a practical recipe for leaders →",
    }),
    art("ai-governance-i-praksis-01", {
      no: "AI-governance i praksis →",
      en: "AI governance in practice →",
    }, detailOnly),
    proj("/ai-readiness-scan", {
      no: "AI Readiness Scan →",
      en: "AI Readiness Scan →",
    }, detailOnly),
    bookLink(BOK_RELEVANT_STANDARD),
  ],
  psc: [
    art("salgsledelse-i-praksis-2026-08", {
      no: "Salgsledelse i praksis →",
      en: "Sales leadership in practice →",
    }),
    art("fornoyd-kunde-lojal-kunde-2026-09", {
      no: "En fornøyd kunde er ikke nødvendigvis en lojal kunde →",
      en: "A satisfied customer is not necessarily a loyal customer →",
    }),
    art("genai-foerste-reklamefilm-psc-2026-05", {
      no: "Min første reklamefilm med Generativ AI →",
      en: "My first commercial film with Generative AI →",
    }, detailOnly),
    art("de-beste-kommersielle-grepene-2026-09", {
      no: "De beste kommersielle grepene →",
      en: "The best commercial moves →",
    }, detailOnly),
  ],
  flowsignal: [
    art("psykologisk-trygghet-krav-2026-01", {
      no: "Psykologisk trygghet er ikke fravær av krav →",
      en: "Psychological safety is not the absence of demands →",
    }),
    art("du-arver-laget-landslag-2026-07", {
      no: "Du arver laget. Du eier utviklingen. →",
      en: "You inherit the team. You own the development. →",
    }),
    art("fire-egne-ai-apper-friksjon-prioritering-2026-06", {
      no: "Fire egne AI-apper – friksjon, prioritering og team →",
      en: "Four own AI apps – friction, prioritisation and teams →",
    }, detailOnly),
  ],
  "ai-discovery": [
    art("hva-sier-ai-om-bedriften-din-2026-11", {
      no: "Hva sier AI om bedriften din? →",
      en: "What does AI say about your business? →",
    }, detailOnly),
    proj("/row-solutions", {
      no: "Row Solutions – kommersielt samarbeid →",
      en: "Row Solutions – commercial collaboration →",
    }),
    ext("https://rowsolutions.no/metoder/ai-discovery", {
      no: "AI Discovery hos Row Solutions →",
      en: "AI Discovery at Row Solutions →",
    }),
    proj("/ai-readiness-scan", {
      no: "AI Readiness Scan – modenhet før investering →",
      en: "AI Readiness Scan – maturity before investment →",
    }),
    ext("https://aidiscovery.no/playbook", {
      no: "The AI Discovery Playbook →",
      en: "The AI Discovery Playbook →",
    }, detailOnly),
  ],
  "ai-readiness-scan": [
    ext("https://rowsolutions.no/innsikt/ai-konkurransekraft-smb", {
      no: "AI kan endre konkurransebildet for SMB. Hvem utnytter mulighetene først? →",
      en: "AI can change the competitive landscape for SMBs. Who captures the opportunities first? →",
    }),
    art("ai-needs-first-tannklinikk-case-01", {
      no: "De fleste starter feil med AI – behov før teknologi →",
      en: "Most people start wrong with AI – needs before technology →",
    }),
    art("ai-governance-i-praksis-01", {
      no: "AI-governance i praksis →",
      en: "AI governance in practice →",
    }, detailOnly),
    art("ki-norge-klare-data-2026-10", {
      no: "KI avslører hvor godt virksomheten egentlig forstår seg selv →",
      en: "AI reveals how well the organisation really understands itself →",
    }, detailOnly),
    art("fra-strategi-til-gjennomforing-2026-09", {
      no: "Fra strategi til gjennomføring →",
      en: "From strategy to execution →",
    }, detailOnly),
  ],
  "salgsflyt-sjekken": [
    art("hvor-mye-salg-virksomheten-glipp-av-2026-10", {
      no: "Hvor mye salg går virksomheten glipp av? →",
      en: "How much sales is your business missing? →",
    }),
    ext("https://rowsolutions.no/innsikt/hvor-stopper-salgsflyten", {
      no: "Hvor stopper salgsflyten egentlig opp? →",
      en: "Where does the sales flow actually stop? →",
    }, detailOnly),
    art("crm-mer-enn-et-systemprosjekt-2026-09", {
      no: "CRM er mer enn et systemprosjekt →",
      en: "CRM is more than a system project →",
    }),
    art("salgsledelse-i-praksis-2026-08", {
      no: "Salgsledelse i praksis →",
      en: "Sales leadership in practice →",
    }, detailOnly),
  ],
  "strategisk-ai-implementering": [
    art("bi-genai-avslutning-master-2026-06", {
      no: "Ferdig, men akkurat startet – BI og Skøyenåsen-case →",
      en: "Finished, but just getting started – BI and Skøyenåsen case →",
    }),
    art("fra-strategi-til-gjennomforing-2026-09", {
      no: "Fra strategi til gjennomføring →",
      en: "From strategy to execution →",
    }),
    art("ai-needs-first-tannklinikk-case-01", {
      no: "De fleste starter feil med AI – behov før teknologi →",
      en: "Most people start wrong with AI – needs before technology →",
    }, detailOnly),
    proj("/skoyenasen-tannklinikk", {
      no: "Skøyenåsen tannklinikk – case →",
      en: "Skøyenåsen dental clinic – case →",
    }, detailOnly),
    bookLink(BOK_RELEVANT_STANDARD),
  ],
  "skoyenasen-tannklinikk": [
    art("ai-needs-first-tannklinikk-case-01", {
      no: "De fleste starter feil med AI – behov før teknologi →",
      en: "Most people start wrong with AI – needs before technology →",
    }),
    art("bi-genai-avslutning-master-2026-06", {
      no: "Mastercase: GenAI i pasient- og kundereisen →",
      en: "Master's case: GenAI in the patient and customer journey →",
    }),
    proj("/strategisk-ai-implementering", {
      no: "Strategisk AI-implementering →",
      en: "Strategic AI implementation →",
    }, detailOnly),
  ],
  "mariusottesen-nettside": [
    art("nettside-lansering-2026-01", {
      no: "Fra koding i 1999 til AI-revolusjon i 2026 – ny hjemmeside og nytt consultingselskap! →",
      en: "From coding in 1999 to AI revolution in 2026 - new website and new consulting company! →",
    }),
    proj("/marius-digitale-ai-assistent", {
      no: "Marius' AI-chatbot på nettsiden →",
      en: "Marius' AI chatbot on the website →",
    }, detailOnly),
    bookLink(BOK_RELEVANT_NETTSIDE, overviewOnly),
    bookLink(BOK_RELEVANT_STANDARD),
    proj("/prosjekter", {
      no: "Se hele AI-prosjektporteføljen →",
      en: "See the full AI project portfolio →",
    }, detailOnly),
  ],
  "marius-digitale-ai-assistent": [
    proj("/mariusottesen-nettside", {
      no: "Nettside for mariusottesen.no →",
      en: "Website for mariusottesen.no →",
    }, detailOnly),
    proj("/consulting", {
      no: "Marius Ottesen Consulting →",
      en: "Marius Ottesen Consulting →",
    }, detailOnly),
    art("ai-governance-i-praksis-01", {
      no: "AI-governance i praksis →",
      en: "AI governance in practice →",
    }),
    ext("https://www.mariusottesen.no/?openChat=1", {
      no: "Test AI-chatboten →",
      en: "Try the AI chatbot →",
    }),
  ],
  "row-solutions": [
    proj("/row-julekalenderen-2026", {
      no: "ROW-kalenderen 2026 – porteføljecase →",
      en: "ROW Calendar 2026 – portfolio case →",
    }),
    ext(ROW_JULEKALENDER_LIVE_URL, {
      no: "Opplev ROW-kalenderen →",
      en: "Experience the ROW calendar →",
    }),
    ext(ROW_SOLUTIONS_LIVE_URL, {
      no: "Besøk Row Solutions →",
      en: "Visit Row Solutions →",
    }),
    ext("https://rowsolutions.no/tjenester", {
      no: "Tjenester hos Row Solutions →",
      en: "Services at Row Solutions →",
    }),
    ext("https://rowsolutions.no/metoder", {
      no: "Metoder og verktøy →",
      en: "Methods and tools →",
    }),
    ext("https://rowsolutions.no/metoder/fra-innsikt-til-resultater", {
      no: "Fra innsikt til resultater →",
      en: "From insight to results →",
    }),
    proj("/ai-discovery", {
      no: "AI Discovery – metode og porteføljeoversikt →",
      en: "AI Discovery – method and portfolio overview →",
    }),
    ext("https://rowsolutions.no/innsikt/hvor-stopper-salgsflyten", {
      no: "Hvor stopper salgsflyten egentlig opp? →",
      en: "Where does the sales flow actually stop? →",
    }),
    ext("https://rowsolutions.no/ai-laget", {
      no: "AI-laget – podcast og praksis →",
      en: "AI-laget – podcast and practice →",
    }, detailOnly),
    ext("https://rowsolutions.no/innsikt/marketing-skaper-ikke-verdi-for-noen-folger-opp", {
      no: "Marketing skaper ikke verdi – hvis ingen følger opp →",
      en: "Marketing does not create value – if no one follows up →",
    }, detailOnly),
  ],
  "row-julekalenderen-2026": [
    art("row-julekalenderen-2026-2026-11", {
      no: "Lederinnlegg: 24 luker, 24 grep →",
      en: "Leadership article: 24 doors, 24 steps →",
    }, detailOnly),
    ext(ROW_JULEKALENDER_LIVE_URL, {
      no: "Opplev ROW-kalenderen →",
      en: "Experience the ROW calendar →",
    }),
    proj("/row-solutions", {
      no: "Row Solutions – plattform og samarbeid →",
      en: "Row Solutions – platform and collaboration →",
    }),
    ext(ROW_SOLUTIONS_LIVE_URL, {
      no: "Besøk rowsolutions.no →",
      en: "Visit rowsolutions.no →",
    }),
    ext("https://rowsolutions.no/metoder/smb-salgsflyt-sjekken", {
      no: "SMB Salgsflyt-sjekken →",
      en: "SMB Sales Flow Check →",
    }, detailOnly),
  ],
  "agentisk-arbeidsflyt": [
    art("forbedre-arbeidsmaten-tenke-pa-nytt-2026-10", {
      no: "Forbedre arbeidsmåten – eller tenke den på nytt? →",
      en: "Improve the way we work – or rethink it? →",
    }),
    art("ai-agenter-praksis-01", {
      no: "AI-agenter i praksis →",
      en: "AI agents in practice →",
    }),
    proj("/ai-innsikts-og-innholdsmotor", {
      no: "AI-innsikts- og innholdsmotor →",
      en: "AI insight and content engine →",
    }, detailOnly),
    art("rag-innsikt-handling-01", {
      no: "Fra RAG til innsikt og handling →",
      en: "From RAG to insight and action →",
    }, detailOnly),
  ],
  "ai-innsikts-og-innholdsmotor": [
    art("crm-genai-medspiller-knowit-2026-06", {
      no: "Når CRM blir en medspiller →",
      en: "When CRM becomes a co-player →",
    }),
    proj("/agentisk-arbeidsflyt", {
      no: "Agentisk arbeidsflyt →",
      en: "Agentic workflow →",
    }),
    art("rag-innsikt-handling-01", {
      no: "Fra RAG til innsikt og handling →",
      en: "From RAG to insight and action →",
    }, detailOnly),
  ],
  "ai-arkitektur-beslutningsstotte": [
    art("ai-arkitektur-beslutningsstotte-01", {
      no: "Jeg bygger AI-arkitektur for beslutningsstøtte →",
      en: "Building AI architecture for decision support →",
    }),
    art("fra-data-til-beslutning-2026-09", {
      no: "Fra data til beslutning →",
      en: "From data to decision →",
    }),
    proj("/control-tower", {
      no: "Control Tower →",
      en: "Control Tower →",
    }, detailOnly),
    bookLink(BOK_RELEVANT_STANDARD),
  ],
  "ai-value-lab-oslo": [
    art("ai-value-lab-share-tell-learn-2026-11", {
      no: "AI Value Lab: Share, Tell & Learn →",
      en: "AI Value Lab: Share, Tell & Learn →",
    }),
    art("ai-value-lab-smb-praksis-2026-06", {
      no: "AI skaper ikke verdi før hverdagen endres →",
      en: "AI does not create value until everyday work changes →",
    }, detailOnly),
    art("ai-needs-first-tannklinikk-case-01", {
      no: "De fleste starter feil med AI – erfaringer fra et reelt case →",
      en: "Most people start wrong with AI – lessons from a real case →",
    }, detailOnly),
    art("ai-value-lab-munch-kickoff-01", {
      no: "Kick off på Munch med AI Value Lab Oslo →",
      en: "Kick off at Munch with AI Value Lab Oslo →",
    }, detailOnly),
    art("ai-value-lab-01", {
      no: "Vi har startet noe jeg mener flere ledere burde gjøre →",
      en: "We have started something I think more leaders should do →",
    }),
    proj("/ai-transformation-value-realization", {
      no: "AI Transformation & Value Realization →",
      en: "AI Transformation & Value Realization →",
    }, detailOnly),
    art("skalar-innovasjon-ideer-verdi-2026-10", {
      no: "Hvorfor blir gode ideer aldri til varig verdi? →",
      en: "Why good ideas never become lasting value →",
    }, detailOnly),
    art("praktisk-oppskrift-skalering-01", {
      no: "Fra pilot til skalering →",
      en: "From pilot to scale →",
    }, detailOnly),
  ],
  "event-planner": [
    art("event-planner-fest-planlegging-2026-08", {
      no: "Jeg skulle bare planlegge en fest — det endte med en AI-plattform →",
      en: "I was only going to plan a party — it became an AI platform →",
    }),
    art("fra-strategi-til-gjennomforing-2026-09", {
      no: "Fra strategi til gjennomføring →",
      en: "From strategy to execution →",
    }),
  ],
  bilagsassistent: [
    art("forbedre-arbeidsmaten-tenke-pa-nytt-2026-10", {
      no: "Forbedre arbeidsmåten – eller tenke den på nytt? →",
      en: "Improve the way we work – or rethink it? →",
    }),
    art("ai-governance-i-praksis-01", {
      no: "AI-governance i praksis →",
      en: "AI governance in practice →",
    }),
    proj("/agentisk-arbeidsflyt", {
      no: "Agentisk arbeidsflyt →",
      en: "Agentic workflow →",
    }, detailOnly),
  ],
  "ai-faginnlegg-hub": [
    bookLink(BOK_RELEVANT_STANDARD),
    art("fra-strategi-til-gjennomforing-2026-09", {
      no: "Fra strategi til gjennomføring →",
      en: "From strategy to execution →",
    }),
    proj("/prosjekter", {
      no: "Se AI-prosjektporteføljen →",
      en: "See the AI project portfolio →",
    }, detailOnly),
  ],
  "psc-promo-video": [
    art("genai-foerste-reklamefilm-psc-2026-05", {
      no: "Min første reklamefilm med Generativ AI →",
      en: "My first commercial film with Generative AI →",
    }),
    proj("/psc", {
      no: "The Predictive Sales Coach →",
      en: "The Predictive Sales Coach →",
    }),
  ],
};

export function relevantVidereLinksForSlug(slug: string): Link[] {
  return RELEVANT_VIDERE_BY_PROJECT_SLUG[slug] ?? [];
}
