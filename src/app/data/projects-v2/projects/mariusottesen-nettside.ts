import type { ProjectV2Record } from "../types";
import { relevantVidereLinksForSlug } from "../relevant-videre-catalog";

const LIVE_SITE_URL = "https://www.mariusottesen.no";

export const mariusottesenNettsideV2: ProjectV2Record = {
  id: "mariusottesen-no-2025",
  slug: "mariusottesen-nettside",
  category: "case_implementation",
  layoutVersion: "project_v2",
  accessMode: "public",
  detailLevel: "full",
  publishedAt: "2025-11-15",
  updatedAt: "2026-08-28",
  date: "2026-08-28",
  displayDate: { no: "28.08.26", en: "28.08.26" },
  title: {
    no: "Nettside for lederprofil, portefølje og AI-demonstratorer (mariusottesen.no)",
    en: "Website for leadership profile, portfolio and AI demonstrators (mariusottesen.no)",
  },
  subtitle: {
    no: "Publisert og kontinuerlig videreutviklet profesjonell profil- og porteføljeplattform",
    en: "Published and continuously developed professional profile and portfolio platform",
  },
  statusLabel: {
    no: "Publisert og løpende videreutviklet",
    en: "Published and under continuous development",
  },
  overviewIntroduction: {
    no: "Nettside for mariusottesen.no — lederprofil, dokumenterte resultater, faginnlegg, AI-prosjekter og tilgangsstyrte demonstratorer. Bygget med Next.js og praktisk AI i hele arbeidsflyten siden slutten av 2025, som samlet profesjonell inngang for rekrutterere, arbeidsgivere og samarbeidspartnere.",
    en: "Website for mariusottesen.no — leadership profile, documented results, articles, AI projects and access-controlled demonstrators. Built with Next.js and practical AI across the workflow since late 2025, as a unified professional entry point for recruiters, employers and partners.",
  },
  overview: {
    what: {
      no: "En profesjonell porteføljeplattform for arbeidsgivere, rekrutterere og beslutningstakere som ønsker å forstå erfaring, resultater, faglig tyngde og praktisk AI-kompetanse i én sammenheng.",
      en: "A professional portfolio platform for employers, recruiters and decision-makers who want to understand experience, results, subject expertise and practical AI competence in one place.",
    },
    challenge: {
      no: "En lederprofil med mye erfaring, dokumenterte resultater, faginnlegg og egne AI-prosjekter blir fort fragmentert på tvers av LinkedIn, CV, presentasjoner og enkeltstående demoer — og gir et ufullstendig bilde av både kommersiell og operasjonell ledelse og praktisk AI-forståelse.",
      en: "A leadership profile with extensive experience, documented results, articles and own AI projects easily becomes fragmented across LinkedIn, CV, presentations and one-off demos — giving an incomplete picture of both commercial and operational leadership and practical AI understanding.",
    },
    built: {
      no: "Publisert nettside med norsk og engelsk innhold: lederprofil, erfaring, resultater, referanser, faginnlegg, AI-prosjekter, consulting, CV og kontakt — inkludert tilgangsstyrte demonstratorer, landingssider for utvalgte løsninger (blant annet Bilagsassistent), Marius' digitale AI-assistent (egen prosjektside), og case-sider for Row Solutions og ROW-kalenderen 2026 i porteføljen.",
      en: "Published website with Norwegian and English content: leadership profile, experience, results, references, articles, AI projects, consulting, CV and contact — including access-controlled demonstrators, landing pages for selected solutions (including Receipt Assistant), Marius' digital AI assistant (dedicated project page), and case pages for Row Solutions and the ROW Calendar 2026 in the portfolio.",
    },
    how: {
      no: "Nettsiden fungerer som en samlet profesjonell flate: først profil og dokumentert leveranseevne, deretter faglig dybde gjennom innlegg, og til slutt konkrete AI-prosjekter og demonstratorer. Utviklet med Next.js, Vercel og AI-assistert arbeidsflyt i Cursor.",
      en: "The website functions as a unified professional surface: first profile and documented delivery capability, then subject depth through articles, and finally concrete AI projects and demonstrators. Developed with Next.js, Vercel and AI-assisted workflow in Cursor.",
    },
    relevance: {
      no: "Viser hvordan en kommersiell leder kan kombinere dokumentert resultathistorikk, tydelig formidling og praktisk AI-utvikling i én troverdig portefølje — relevant for rekruttering, samarbeid og faglig dialog.",
      en: "Shows how a commercial leader can combine documented results history, clear communication and practical AI development in one credible portfolio — relevant for recruitment, collaboration and professional dialogue.",
    },
    status: {
      no: "Publisert og kontinuerlig videreutviklet profesjonell profil- og porteføljeplattform. Nettsiden er live og oppdateres etter hvert som nye prosjekter, innlegg og løsninger modnes.",
      en: "Published and continuously developed professional profile and portfolio platform. The site is live and updated as new projects, articles and solutions mature.",
    },
    development: {
      no: "Videre potensial inkluderer bedre analyse av brukerreiser og CTA-er, sterkere internlenking, videre SEO-optimalisering, flere engelske sider og tydeligere kobling mellom prosjekter, faginnlegg, erfaring og resultater.",
      en: "Further potential includes better analysis of user journeys and CTAs, stronger internal linking, further SEO optimisation, more English pages and clearer links between projects, articles, experience and results.",
    },
    adaptation: {
      no: "Arbeidsmetoden kan overføres til andre profesjonelle profilplattformer, lederprofiler, fagporteføljer, prosjektarkiver og rådgiver- og ekspertprofiler — uten å fremstilles som leverte kundeprosjekter.",
      en: "The working method can be transferred to other professional profile platforms, leadership profiles, subject portfolios, project archives and advisor and expert profiles — without being presented as delivered client projects.",
    },
  },
  overviewImage: "/images/mariusottesen-nettside-hjemmeside.png?v=20260717",
  detailHeroImage: "/images/mariusottesen-nettside-hero.png?v=20260719",
  detailHeroObjectPosition: "center",
  needsNewDetailHero: false,
  altText: {
    no: "mariusottesen.no – lederprofil, portefølje og AI-demonstratorer",
    en: "mariusottesen.no – leadership profile, portfolio and AI demonstrators",
  },
  overviewImageFormat: "standard_1x3",
  detailHeroMissing: false,
  detailDestination: "/mariusottesen-nettside",
  liveSolutionUrl: LIVE_SITE_URL,
  ctaLabels: {
    overviewSecondary: { no: "Åpne nettsiden", en: "Open the website" },
    detailPrimary: { no: "Åpne nettsiden", en: "Open the website" },
    detailSecondary: { no: "Ta kontakt", en: "Contact" },
  },
  seo: {
    title: {
      no: "Nettsideprosjekt mariusottesen.no | Marius Ottesen",
      en: "Website project mariusottesen.no | Marius Ottesen",
    },
    description: {
      no: "Utviklings- og porteføljecase: hvordan mariusottesen.no er bygget som profilplattform, fagarkiv og digital inngang — med Next.js, Cursor og AI-assistert produktutvikling.",
      en: "Development and portfolio case: how mariusottesen.no is built as a profile platform, subject archive and digital entry point — with Next.js, Cursor and AI-assisted product development.",
    },
    ogImage: "/images/mariusottesen-nettside-hero.png?v=20260719",
    canonicalPath: "/mariusottesen-nettside",
  },
  strategicPlatformSlug: "mariusottesen-nettside",
  fagPerspektivLinks: relevantVidereLinksForSlug("mariusottesen-nettside"),
};
