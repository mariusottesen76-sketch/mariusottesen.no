import type { FaginnleggInnlegg } from "../../lib/faginnlegg-types";

const linkClass =
  "text-indigo-300 underline underline-offset-2 decoration-indigo-500/70 hover:text-indigo-200 transition-colors";

const valueLab = `<a href="https://www.linkedin.com/company/aivaluelaboslo/" target="_blank" rel="noopener noreferrer" class="${linkClass}">AI Value Lab Oslo</a>`;

const proj = (href: string, label: string) =>
  `<a href="${href}" class="${linkClass}">${label}</a>`;

export const aiValueLabShareTellLearn202611: FaginnleggInnlegg = {
  id: "ai-value-lab-share-tell-learn-2026-11",
  tittel: {
    no: "AI Value Lab: Share, Tell & Learn",
    en: "AI Value Lab: Share, Tell & Learn",
  },
  undertittel: {
    no: "Erfaringsdeling med Tatiana Hanecakova og Ole Mjelde på Deichman Bjørvika",
    en: "Experience sharing with Tatiana Hanecakova and Ole Mjelde at Deichman Bjørvika",
  },
  teaser: {
    no: "Tre timer med erfaringsdeling om AI i arbeidsprosesser, fra demo til app, og fra mulighet til kommersiell verdi — fra AI Value Lab Oslo på Deichman Bjørvika.",
    en: "Three hours of experience sharing on AI in workflows, from demo to app, and from possibility to commercial value — from AI Value Lab Oslo at Deichman Bjørvika.",
  },
  metaTitle: {
    no: "AI Value Lab: Share, Tell & Learn | Erfaringsdeling Oslo",
    en: "AI Value Lab: Share, Tell & Learn | Experience sharing Oslo",
  },
  metaDescription: {
    no: "Faginnlegg 28.11.26: AI Value Lab Oslo med Tatiana Hanecakova og Ole Mjelde — prosesser, MCP, AI Discovery og kommersiell verdi i praksis.",
    en: "Article 28 Nov 2026: AI Value Lab Oslo with Tatiana Hanecakova and Ole Mjelde — workflows, MCP, AI Discovery and commercial value in practice.",
  },
  dato: "2026-11-28",
  visningsDato: "28.11.26",
  kategori: "AI / KI",
  bildeUrl: "/images/ai-value-lab-deichman-share-tell-learn-2026-11.jpg",
  bildeVersjon: "20261126",
  bildeModalBred: true,
  bildeDetaljStor: true,
  bildeAlt: {
    no: "Marius Ottesen, Ole Mjelde og Tatiana Hanecakova ved et bord på Deichman Bjørvika under AI Value Lab-møte",
    en: "Marius Ottesen, Ole Mjelde and Tatiana Hanecakova at a table in Deichman Bjørvika during an AI Value Lab session",
  },
  link: "https://www.linkedin.com/in/mariusottesen/recent-activity/all/",
  hasTags: {
    no: "#AI #AIValueLab #DigitalTransformasjon #Ledelse #Erfaringsdeling",
    en: "#AI #AIValueLab #DigitalTransformation #Leadership #ExperienceSharing",
  },
  innhold: {
    no: `I en travel hverdag fylles kalenderen fort med jobb, kunder og egne prosjekter. Da er det verdifullt å stoppe opp, løfte blikket og diskutere utfordringer med mennesker man har tillit til.

I dag møtte jeg igjen Tatiana Hanecakova og Ole Mjelde på Deichman Bjørvika. Tre timer med erfaringsdeling, nye perspektiver og gode råd.

Det var nettopp derfor vi etablerte ${valueLab}, med et ønske om å utforske, bygge, teste og lære av hverandre (${proj("/faginnlegg/ai-value-lab-01", "oppstarten")} · ${proj("/faginnlegg/ai-value-lab-munch-kickoff-01", "kick off på Munch")}). Nettopp vår ulike bakgrunn, kompetanse og erfaring gjør diskusjonene særlig verdifulle.

<h2 class="!mt-6">Noe av det vi diskuterte</h2>

<strong>Fra tidsbesparelse til bedre arbeidsprosesser.</strong>
Tatiana delte hvordan AI brukes i økonomiske analyser, budsjettering, Excel, kontraktsgjennomgang og søk i store dokumentmengder. Hvordan kan individuell effektivisering løftes til delte arbeidsprosesser og automatisering i virksomheter?

<strong>Fra samtale til faktisk applikasjon.</strong>
Ole demonstrerte en reiseapp han hadde bygget med AI. Gjennom MCP og integrasjoner mot blant annet Booking.com og Kiwi kunne løsningen undersøke reisealternativer og samle planleggingen i én app. Det viser hvor kort veien fra idé til nyttig verktøy kan bli — et tema vi også tar opp i ${proj("/faginnlegg/nar-alle-kan-bygge-fuse-2026-11", "Når alle kan bygge, hva bør vi bygge?")}.

<strong>Fra AI-mulighet til kommersiell verdi.</strong>
Jeg delte erfaringer fra ${proj("/ai-discovery", "AI Discovery")} og flere egne AI-prosjekter som ${proj("/salgsflyt-sjekken", "SMB Salgsflyt-sjekken")} og ${proj("/ai-readiness-scan", "AI Readiness Scan")}. Vi diskuterte konkrete utfordringer jeg møter hos kunder, blant annet ubesvarte kundehenvendelser, informasjon som stopper hos nøkkelpersoner og mangelfull kundeoppfølging. Hvordan kan vi redusere denne friksjonen? Ofte må vi forstå og forbedre prosessene før vi automatiserer. Vi utvekslet også erfaringer og ideer til hvordan AI-opplæring og kursvirksomhet kan tilpasses konkrete behov, arbeidsprosesser og systemer hos kunder jeg arbeider med.

<strong>Fra taus kunnskap til bedre arbeidsflyt.</strong>
Vi diskuterte hvordan virksomheter kan gjøre kompetanse og erfaringer som i dag sitter hos enkeltpersoner, tilgjengelige for flere. Ved å dokumentere hvordan oppgaver faktisk utføres, blir det lettere å dele kunnskap, forbedre arbeidsflyten og identifisere muligheter for automatisering.

Vi var også innom testing, kvalitetssikring og betydningen av å tilpasse AI-løsninger til systemene og hverdagen til dem som faktisk skal bruke dem.

Fellesnevneren? AI kan gi stor personlig nytte, men den større verdien oppstår når vi omsetter erfaringer til bedre beslutninger, arbeidsprosesser og kundeopplevelser i virksomhetene vi jobber i eller med.

For meg gir slike møter også et fortrolig rom for å utfordre egne vurderinger, få konkrete innspill og finne nye veier videre.

Takk, Tatiana og Ole, for raus deling og en veldig hyggelig lørdag!

<strong>Hvem setter du av tid til å dele erfaringer og utfordre ideer med?</strong>

Les mer om initiativet på ${proj("/ai-value-lab-oslo", "AI Value Lab Oslo")} i porteføljen.`,
    en: `In a busy everyday life, the calendar fills quickly with work, customers and your own projects. It is valuable to pause, look up and discuss challenges with people you trust.

Today I met Tatiana Hanecakova and Ole Mjelde again at Deichman Bjørvika. Three hours of experience sharing, new perspectives and good advice.

That is exactly why we established ${valueLab} — to explore, build, test and learn from each other (${proj("/faginnlegg/ai-value-lab-01", "how we started")} · ${proj("/faginnlegg/ai-value-lab-munch-kickoff-01", "kick off at Munch")}). Our different backgrounds, skills and experience make the discussions especially valuable.

<h2 class="!mt-6">Some of what we discussed</h2>

<strong>From time savings to better workflows.</strong>
Tatiana shared how AI is used in financial analysis, budgeting, Excel, contract review and search in large document volumes. How can individual efficiency be lifted into shared workflows and automation in organisations?

<strong>From conversation to real application.</strong>
Ole demonstrated a travel app he had built with AI. Through MCP and integrations with Booking.com, Kiwi and others, the solution could explore travel options and gather planning in one app. It shows how short the path from idea to useful tool can be — a theme we also explore in ${proj("/en/articles/nar-alle-kan-bygge-fuse-2026-11", "When everyone can build, what should we build?")}.

<strong>From AI possibility to commercial value.</strong>
I shared experience from ${proj("/en/ai-discovery", "AI Discovery")} and several own AI projects such as ${proj("/en/salgsflyt-sjekken", "SMB Sales Flow Check")} and ${proj("/en/ai-readiness-scan", "AI Readiness Scan")}. We discussed concrete challenges I meet with customers, including unanswered enquiries, information that stops with key individuals and weak customer follow-up. How can we reduce this friction? Often we must understand and improve processes before we automate. We also exchanged ideas on how AI training can be tailored to concrete needs, workflows and systems at the customers I work with.

<strong>From tacit knowledge to better workflow.</strong>
We discussed how organisations can make competence and experience that today sits with individuals available to more people. By documenting how tasks are actually performed, it becomes easier to share knowledge, improve workflow and spot automation opportunities.

We also touched on testing, quality assurance and the importance of adapting AI solutions to the systems and everyday reality of those who will actually use them.

The common thread? AI can deliver great personal benefit, but the greater value appears when we turn experience into better decisions, workflows and customer experiences in the organisations we work in or with.

For me, meetings like this also provide a confidential space to challenge my own judgements, get concrete input and find new ways forward.

Thank you, Tatiana and Ole, for generous sharing and a very pleasant Saturday!

<strong>Who do you set aside time to share experience and challenge ideas with?</strong>

Read more about the initiative at ${proj("/en/ai-value-lab-oslo", "AI Value Lab Oslo")} in the portfolio.`,
  },
};