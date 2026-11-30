import type { ProjectV2Record } from "../types";
import { relevantVidereLinksForSlug } from "../relevant-videre-catalog";

const IMAGE_VERSION = "20261130";

export const mariusDigitaleAiAssistentV2: ProjectV2Record = {
  id: "marius-digitale-ai-assistent-2026",
  slug: "marius-digitale-ai-assistent",
  category: "app_prototype",
  layoutVersion: "project_v2",
  accessMode: "public",
  detailLevel: "full",
  publishedAt: "2026-11-30",
  updatedAt: "2026-11-30",
  updateSummary: {
    no: "08S: produkt- og kommersiell presentasjon, «Test AI-chatboten»-CTA med kontrollert åpning av chat.",
    en: "08S: product and commercial positioning, “Try the AI chatbot” CTA with controlled chat opening.",
  },
  date: "2026-11-30",
  displayDate: { no: "30.11.26", en: "30.11.26" },
  title: {
    no: "Marius' AI-chatbot og digitale assistent",
    en: "Marius' AI chatbot and digital assistant",
  },
  subtitle: {
    no: "AI-chatbot som svarer, veileder og gjør kunnskap tilgjengelig.",
    en: "AI chatbot that answers, guides and makes knowledge accessible.",
  },
  statusLabel: {
    no: "Publisert løsning",
    en: "Published solution",
  },
  overviewIntroduction: {
    no: "Jeg har utviklet og publisert en egen AI-chatbot på mariusottesen.no. Den hjelper besøkende med spørsmål om min ledererfaring, kompetanse, utdanning, resultater, prosjekter og rådgivningstjenester.\n\nChatboten kombinerer strukturert virksomhetskunnskap med Anthropic Claude Haiku for relevante, kildebaserte svar. Den bruker begrenset samtalekontekst, håndterer oppfølgingsspørsmål og veileder brukeren til relevant innhold — på norsk og engelsk.",
    en: "I developed and published my own AI chatbot on mariusottesen.no. It helps visitors with questions about my leadership experience, skills, education, results, projects and advisory services.\n\nThe chatbot combines structured business knowledge with Anthropic Claude Haiku for relevant, source-based answers. It uses limited conversation context, handles follow-up questions and guides users to relevant content — in Norwegian and English.",
  },
  overview: {
    what: {
      no: "En publisert AI-chatbot integrert på mariusottesen.no. Løsningen fungerer på norsk og engelsk og gjør det enklere å finne informasjon gjennom naturlig dialog.",
      en: "A published AI chatbot integrated on mariusottesen.no. The solution works in Norwegian and English and makes it easier to find information through natural conversation.",
    },
    challenge: {
      no: "Tradisjonelle nettsider krever at besøkende selv navigerer mellom sider og dokumenter. Rekrutterere, potensielle kunder og samarbeidspartnere kan ha konkrete spørsmål uten å vite hvor informasjonen ligger — chatboten senker terskelen for å finne svar og kontaktpunkter.",
      en: "Traditional websites require visitors to navigate between pages and documents themselves. Recruiters, prospective clients and partners may have concrete questions without knowing where the information lives — the chatbot lowers the barrier to finding answers and contact points.",
    },
    built: {
      no: "Tospråklig chat med proaktiv velkomst, forslag til spørsmål, kildehenvisninger, oppfølging og temaskift, kontaktveiledning og avgrensninger utenfor dokumentert innhold. Publisert og aktiv på mariusottesen.no — ikke presentert som universal korrekthet eller kundeleveranse til andre virksomheter.",
      en: "Bilingual chat with proactive welcome, suggested questions, source references, follow-up and topic shifts, contact guidance and boundaries outside documented content. Published and active on mariusottesen.no — not presented as universal correctness or as a client delivery for other organisations.",
    },
    how: {
      no: "Besøkende åpner chatboten eller møter en velkomstinvitasjon. De stiller spørsmål med egne ord, og assistenten bruker relevant, kvalitetssikret informasjon fra nettstedet til å formulere svar med kilder. Ved behov benyttes en språkmodell for mer sammensatte spørsmål.",
      en: "Visitors open the chatbot or meet a welcome invitation. They ask questions in their own words, and the assistant uses relevant, quality-assured information from the website to formulate answers with sources. A language model is used when needed for more complex questions.",
    },
    relevance: {
      no: "Demonstrerer praktisk AI-utvikling, strukturering av virksomhetskunnskap, samspill mellom språkmodell og autoritative kilder, brukerorientert produktutvikling samt testing og kontinuerlig forbedring — relevant for rekruttering, arbeidsgivere, kunder og samarbeid om AI-baserte tjenester.",
      en: "Demonstrates practical AI development, structuring business knowledge, interplay between language model and authoritative sources, user-oriented product development, and testing and continuous improvement — relevant for recruitment, employers, clients and collaboration on AI-based services.",
    },
    status: {
      no: "Publisert og aktiv på mariusottesen.no. Løsningen videreutvikles gjennom testing, brukerinnsikt og forbedringer av samtaleflyt, kildegrunnlag og brukeropplevelse — uten udokumenterte effektmålinger.",
      en: "Published and active on mariusottesen.no. The solution is further developed through testing, user insight and improvements to conversation flow, knowledge sources and user experience — without undocumented impact metrics.",
    },
    development: {
      no: "Mulig tilpasning til andre virksomheter gjennom Marius Ottesen Consulting — som mulighet, ikke dokumentert kundeleveranse. Videre spor kan inkludere dokument-RAG, integrasjoner og bedre analyse av ubesvarte spørsmål.",
      en: "Possible adaptation for other organisations through Marius Ottesen Consulting — as a possibility, not a documented client delivery. Further tracks may include document RAG, integrations and better analysis of unanswered questions.",
    },
    adaptation: {
      no: "Eksempler: kundeservice, salg og kundeveiledning, rådgivning og intern kunnskapsdeling — med særskilt vurdering av tilgangsstyring og personvern der det gjelder.",
      en: "Examples: customer service, sales and customer guidance, advisory work and internal knowledge sharing — with separate assessment of access control and privacy where relevant.",
    },
  },
  overviewImage: `/images/marius-digitale-ai-assistent-hjemmeside.png?v=${IMAGE_VERSION}`,
  detailHeroImage: `/images/marius-digitale-ai-assistent-hero.png?v=${IMAGE_VERSION}`,
  detailHeroObjectPosition: "center",
  needsNewOverviewImage: false,
  needsNewDetailHero: false,
  overviewImageMissing: false,
  detailHeroMissing: false,
  altText: {
    no: "Marius' AI-chatbot på mariusottesen.no — samtale, kildehenvisning og chatgrensesnitt",
    en: "Marius' AI chatbot on mariusottesen.no — conversation, source reference and chat interface",
  },
  overviewImageFormat: "standard_1x3",
  detailDestination: "/marius-digitale-ai-assistent",
  ctaLabels: {
    overviewPrimary: { no: "Utforsk prosjektet", en: "Explore the project" },
    overviewSecondary: { no: "Test AI-chatboten", en: "Try the AI chatbot" },
    detailPrimary: { no: "Test AI-chatboten", en: "Try the AI chatbot" },
    detailSecondary: { no: "Ta kontakt", en: "Contact" },
  },
  seo: {
    title: {
      no: "Marius' AI-chatbot og digitale assistent | mariusottesen.no",
      en: "Marius' AI chatbot and digital assistant | mariusottesen.no",
    },
    description: {
      no: "Publisert tospråklig AI-chatbot og kunnskapsbasert digital assistent på mariusottesen.no — svar, kilder, oppfølging og veiledning. Utviklet, testet og videreutviklet som konkret produkt.",
      en: "Published bilingual AI chatbot and knowledge-based digital assistant on mariusottesen.no — answers, sources, follow-up and guidance. Developed, tested and improved as a concrete product.",
    },
    ogImage: `/images/marius-digitale-ai-assistent-hero.png?v=${IMAGE_VERSION}`,
    canonicalPath: "/marius-digitale-ai-assistent",
  },
  strategicPlatformSlug: "marius-digitale-ai-assistent",
  fagPerspektivLinks: relevantVidereLinksForSlug("marius-digitale-ai-assistent"),
  applicationGroups: [
    {
      heading: {
        no: "Mulig anvendelse for andre virksomheter",
        en: "Possible use for other organisations",
      },
      items: [
        {
          no: "Kundeservice — svar på vanlige spørsmål om tjenester, priser, åpningstider og prosesser.",
          en: "Customer service — answers to common questions about services, prices, opening hours and processes.",
        },
        {
          no: "Salg og kundeveiledning — hjelpe besøkende å finne relevante tjenester og komme videre til kontakt.",
          en: "Sales and customer guidance — help visitors find relevant services and move on to contact.",
        },
        {
          no: "Rådgivning — forklare kompetanse, metoder, leveranser og samarbeidsmuligheter.",
          en: "Advisory — explain competence, methods, deliverables and collaboration options.",
        },
        {
          no: "Intern kunnskapsdeling — godkjente rutiner og dokumenter for medarbeidere (krever tilgangsstyring og personvurdering).",
          en: "Internal knowledge sharing — approved routines and documents for employees (requires access control and privacy assessment).",
        },
      ],
    },
  ],
};