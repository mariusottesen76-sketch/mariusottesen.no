import type { StrategicPlatformProject } from "./types";

const utvikler = {
  navn: { no: "Marius Ottesen", en: "Marius Ottesen" },
  rolle: { no: "Kommersiell leder og AI-strateg", en: "Commercial leader and AI strategist" },
  beskrivelse: {
    no: "Ansvar for idé og konsept, produkt- og brukerbehov, kunnskapsstruktur og kvalitet, AI-arkitektur og funksjonelle krav, praktisk utvikling med AI-assistert programmering i Cursor, testing og evaluering, publisering og videreutvikling — kombinert med kommersiell og operasjonell erfaring.",
    en: "Responsible for idea and concept, product and user needs, knowledge structure and quality, AI architecture and functional requirements, practical development with AI-assisted programming in Cursor, testing and evaluation, publication and further development — combined with commercial and operational experience.",
  },
};

export const mariusDigitaleAiAssistentPlatform: StrategicPlatformProject = {
  slug: "marius-digitale-ai-assistent",
  prosjektId: "marius-digitale-ai-assistent-2026",
  detailPath: "/marius-digitale-ai-assistent",
  meta: {
    title: {
      no: "Marius' AI-chatbot og digitale assistent | mariusottesen.no",
      en: "Marius' AI chatbot and digital assistant | mariusottesen.no",
    },
    description: {
      no: "Publisert AI-chatbot som svarer, veileder og viser kilder — norsk og engelsk. Digital assistent utviklet, testet og forbedret på mariusottesen.no.",
      en: "Published AI chatbot that answers, guides and shows sources — Norwegian and English. Digital assistant developed, tested and improved on mariusottesen.no.",
    },
    ogImage: "/images/marius-digitale-ai-assistent-hero.png?v=20261130",
    canonicalPath: "/marius-digitale-ai-assistent",
  },
  teaser: {
    undertittel: {
      no: "En intelligent, kunnskapsbasert chatbot som svarer på spørsmål, veileder besøkende og gjør informasjon tilgjengelig på norsk og engelsk.",
      en: "An intelligent, knowledge-based chatbot that answers questions, guides visitors and makes information accessible in Norwegian and English.",
    },
    intro: {
      no: "Publisert AI-chatbot på mariusottesen.no — produkt, ikke bare teknisk tillegg til nettsiden.",
      en: "Published AI chatbot on mariusottesen.no — a product, not just a technical add-on to the website.",
    },
    blokker: {
      utfordring: {
        no: "Mye informasjon — vanskelig navigasjon når besøkende ikke vet hvor de skal lete.",
        en: "Much information — difficult navigation when visitors do not know where to look.",
      },
      bygget: {
        no: "Tospråklig chat, kilder, forslag, velkomst og oppfølging.",
        en: "Bilingual chat, sources, suggestions, welcome and follow-up.",
      },
      relevans: {
        no: "Praktisk AI-produkt og grunnlag for tilpassede assistenter hos andre virksomheter.",
        en: "Practical AI product and basis for tailored assistants in other organisations.",
      },
      status: {
        no: "Publisert og aktiv — kontinuerlig forbedring, ingen udokumenterte effektmål.",
        en: "Published and active — continuous improvement, no undocumented impact metrics.",
      },
    },
    videreutvikling: {
      no: "Mulig RAG, integrasjoner, innsikt og tilpasning — skilt fra dagens hybridprodukt.",
      en: "Possible RAG, integrations, insight and customisation — separated from today's hybrid product.",
    },
  },
  detail: {
    statusBadge: {
      no: "Publisert AI-chatbot · norsk og engelsk",
      en: "Published AI chatbot · Norwegian and English",
    },
    hero: {
      verdiforslag: {
        no: "Fra spørsmål til relevante, kildebaserte svar.",
        en: "From questions to relevant, source-based answers.",
      },
      executiveSummary: {
        no: "Jeg har utviklet og publisert en egen AI-chatbot på mariusottesen.no. Den hjelper besøkende med spørsmål om ledererfaring, kompetanse, utdanning, resultater, prosjekter og rådgivning. Chatboten kombinerer strukturert virksomhetskunnskap med Anthropic Claude Haiku, begrenset samtalekontekst og kildehenvisninger. Prosjektet viser hvordan AI-chatboter kan utvikles fra enkle Q&A-løsninger til mer avanserte digitale assistenter — og kan danne grunnlag for tilpassede løsninger gjennom Marius Ottesen Consulting.",
        en: "I developed and published my own AI chatbot on mariusottesen.no. It helps visitors with questions about leadership experience, skills, education, results, projects and advisory services. The chatbot combines structured business knowledge with Anthropic Claude Haiku, limited conversation context and source references. The project shows how AI chatbots can evolve from simple Q&A into more advanced digital assistants — and can provide a basis for tailored solutions through Marius Ottesen Consulting.",
      },
      bildeAlt: {
        no: "Marius' AI-chatbot — chat med spørsmål, svar og kilder på mariusottesen.no",
        en: "Marius' AI chatbot — chat with question, answer and sources on mariusottesen.no",
      },
    },
    utfordring: {
      heading: { no: "Utfordringen", en: "The challenge" },
      body: {
        no: "mariusottesen.no inneholder omfattende informasjon: profil, erfaring, resultater, utdanning, CV, referanser, faginnlegg, prosjekter, consulting og samarbeid som Row Solutions. Rekrutterere vil forstå ledererfaring og resultater. Potensielle kunder vil vurdere rådgivning og AI-løsninger. Partnere vil undersøke prosjekter og metoder. Tradisjonell navigasjon krever at besøkende vet hvor de skal lete — chatboten reduserer avstanden mellom spørsmål og relevant informasjon.",
        en: "mariusottesen.no holds extensive information: profile, experience, results, education, CV, references, articles, projects, consulting and collaborations such as Row Solutions. Recruiters want to understand leadership experience and results. Prospective clients want to assess advisory services and AI solutions. Partners want to explore projects and methods. Traditional navigation requires visitors to know where to look — the chatbot shortens the distance between questions and relevant information.",
      },
      followUp: {
        body: {
          no: "Chatboten er et eget produkt, men bygger på nettsideplattformen dokumentert under",
          en: "The chatbot is its own product, but builds on the website platform documented under",
        },
        link: {
          href: "/mariusottesen-nettside",
          label: { no: "Nettside for mariusottesen.no", en: "Website for mariusottesen.no" },
        },
      },
    },
    logikk: {
      heading: { no: "Løsningen", en: "The solution" },
      body: {
        no: "En publisert AI-chatbot som møter besøkende med dialog i stedet for ren meny-navigasjon:",
        en: "A published AI chatbot that meets visitors with dialogue instead of menu navigation alone:",
      },
      steps: [
        {
          tittel: { no: "Svar på erfaring og kompetanse", en: "Answers on experience and skills" },
          beskrivelse: {
            no: "Spørsmål om utdanning, karriere, resultater og kvalifikasjoner — med kilder.",
            en: "Questions about education, career, results and qualifications — with sources.",
          },
        },
        {
          tittel: { no: "Rådgivning og prosjekter", en: "Advisory and projects" },
          beskrivelse: {
            no: "Forklarer tjenester, AI-prosjekter i porteføljen og veier videre.",
            en: "Explains services, AI projects in the portfolio and next steps.",
          },
        },
        {
          tittel: { no: "Oppfølging og temaskift", en: "Follow-up and topic shifts" },
          beskrivelse: {
            no: "Korte oppfølgingsspørsmål innenfor tillatte temaer — uten å garantere perfekt kontekst i alle tilfeller.",
            en: "Short follow-up questions within allowed topics — without guaranteeing perfect context in every case.",
          },
        },
        {
          tittel: { no: "Kildehenvisninger", en: "Source references" },
          beskrivelse: {
            no: "Viser relevante sider slik at svar kan etterprøves.",
            en: "Shows relevant pages so answers can be verified.",
          },
        },
        {
          tittel: { no: "Velkomst og forslag", en: "Welcome and suggestions" },
          beskrivelse: {
            no: "Proaktiv invitasjon etter ca. 2,5 sekunder og forslag til første spørsmål.",
            en: "Proactive invitation after ~2.5 seconds and suggested first questions.",
          },
        },
        {
          tittel: { no: "Norsk og engelsk", en: "Norwegian and English" },
          beskrivelse: {
            no: "Samme produkt på begge språk.",
            en: "The same product in both languages.",
          },
        },
      ],
    },
    bygget: {
      heading: { no: "Hva som er utviklet", en: "What has been developed" },
      items: [
        { no: "Tospråklig chatgrensesnitt", en: "Bilingual chat interface" },
        { no: "Proaktiv velkomstboble", en: "Proactive welcome bubble" },
        { no: "Forslag til spørsmål og kontaktinformasjon i chatten", en: "Suggested questions and contact information in chat" },
        { no: "Samtaleoppfølging og temaskift innen definerte grenser", en: "Conversation follow-up and topic shifts within defined boundaries" },
        { no: "Strukturert kunnskapsgrunnlag og kildebaserte svar", en: "Structured knowledge base and source-based answers" },
        { no: "Veiledning til sider og kontakt", en: "Guidance to pages and contact" },
        { no: "Avgrensninger for sensitive eller udokumenterte opplysninger", en: "Boundaries for sensitive or undocumented information" },
      ],
    },
    hvordan: {
      heading: { no: "Hvordan chatboten fungerer for besøkende", en: "How the chatbot works for visitors" },
      intro: {
        no: "Besøkende åpner chatboten eller møter en velkomstinvitasjon. De stiller spørsmål med egne ord, og assistenten bruker relevant, kvalitetssikret informasjon fra nettstedet til å formulere svar med kilder. Ved behov benyttes en språkmodell for mer sammensatte spørsmål.",
        en: "Visitors open the chatbot or meet a welcome invitation. They ask questions in their own words, and the assistant uses relevant, quality-assured information from the website to formulate answers with sources. A language model is used when needed for more complex questions.",
      },
      steps: [
        {
          tittel: { no: "Åpne chat", en: "Open chat" },
          beskrivelse: { no: "Flytende knapp eller velkomstboble.", en: "Floating button or welcome bubble." },
        },
        {
          tittel: { no: "Stille spørsmål", en: "Ask a question" },
          beskrivelse: { no: "Egen tekst eller valgt forslag.", en: "Own text or a selected suggestion." },
        },
        {
          tittel: { no: "Få svar med kilder", en: "Receive answers with sources" },
          beskrivelse: { no: "Relevant innhold fra godkjente kilder på nettstedet.", en: "Relevant content from approved sources on the website." },
        },
        {
          tittel: { no: "Oppfølging ved behov", en: "Follow-up when needed" },
          beskrivelse: { no: "Korte oppfølginger når temaet fortsatt er relevant.", en: "Short follow-ups when the topic is still relevant." },
        },
      ],
    },
    contentSections: [
      {
        heading: { no: "Hvordan løsningen fungerer teknisk", en: "How the solution works technically" },
        body: {
          no: "Bygget inn i nettstedet med Next.js og TypeScript, publisert via Vercel. Anthropic Claude Haiku brukes ved mer sammensatte spørsmål. Strukturert kunnskapsgrunnlag i kodebasen styrer kildeutvalg; autoritative svar for dokumenterte fakta kombineres med språkmodell der det er hensiktsmessig. Begrenset samtalekontekst, test- og regresjonsopplegg, feilhåndtering og rate limiting. Utviklet med AI-assistert arbeidsflyt i Cursor. Dette er en hybrid, kunnskapsbasert assistent — ikke en fullskala vektorbasert RAG-plattform eller autonom agent.",
          en: "Built into the website with Next.js and TypeScript, published via Vercel. Anthropic Claude Haiku is used for more complex questions. A structured knowledge base in the codebase drives source selection; authoritative answers for documented facts are combined with a language model where appropriate. Limited conversation context, test and regression setup, error handling and rate limiting. Developed with AI-assisted workflow in Cursor. This is a hybrid, knowledge-based assistant — not a full-scale vector-based RAG platform or autonomous agent.",
        },
      },
      {
        heading: { no: "Utviklingsprosess og erfaringer", en: "Development process and experience" },
        body: {
          no: "Fra faktisk utvikling og testing — ikke hypotetiske funksjoner:",
          en: "From actual development and testing — not hypothetical features:",
        },
        steps: [
          {
            tittel: { no: "Kunnskapskvalitet", en: "Knowledge quality" },
            beskrivelse: {
              no: "Skille dokumentert informasjon fra det chatboten ikke kan bekrefte.",
              en: "Distinguish documented information from what the chatbot cannot confirm.",
            },
          },
          {
            tittel: { no: "Ulike formuleringer", en: "Different phrasings" },
            beskrivelse: {
              no: "«Hva er Marius' utdannelse?» og «Hva er hans utdannelse?» må gi konsistente svar.",
              en: "“What is Marius' education?” and “What did he study?” must yield consistent answers.",
            },
          },
          {
            tittel: { no: "Oppfølgingsspørsmål", en: "Follow-up questions" },
            beskrivelse: {
              no: "Korte spørsmål som «I hvilke fag?» krevde kontrollert samtalekontekst.",
              en: "Short questions like “In which subjects?” required controlled conversation context.",
            },
          },
          {
            tittel: { no: "Temaskifter", en: "Topic shifts" },
            beskrivelse: {
              no: "Fra utdanning til ledererfaring uten å videreføre feil kontekst.",
              en: "From education to leadership experience without carrying wrong context forward.",
            },
          },
          {
            tittel: { no: "Kildebruk", en: "Use of sources" },
            beskrivelse: {
              no: "CV, profil, prosjekter og rådgivningssider må sees i sammenheng.",
              en: "CV, profile, projects and advisory pages must be seen in context.",
            },
          },
          {
            tittel: { no: "Tilgjengelighet", en: "Availability" },
            beskrivelse: {
              no: "Chatten skal være synlig også når API midlertidig er begrenset.",
              en: "Chat should remain visible even when the API is temporarily limited.",
            },
          },
          {
            tittel: { no: "Brukeropplevelse", en: "User experience" },
            beskrivelse: {
              no: "Proaktiv velkomst etter ca. 2,5 sekunder økte oppdagelighet (08R).",
              en: "Proactive welcome after ~2.5 seconds increased discoverability (08R).",
            },
          },
        ],
      },
      {
        heading: { no: "Læringspunkter", en: "Learning points" },
        body: {
          no: "Overordnede læringer relevante også for andre virksomheter:",
          en: "Overall lessons relevant to other organisations too:",
        },
        steps: [
          {
            tittel: { no: "Kunnskapsgrunnlaget er avgjørende", en: "The knowledge base is decisive" },
            beskrivelse: {
              no: "Kvaliteten på godkjent innhold styrer hva chatboten kan svare på.",
              en: "The quality of approved content governs what the chatbot can answer.",
            },
          },
          {
            tittel: { no: "Språkmodell alene garanterer ikke korrekthet", en: "A language model alone does not guarantee correctness" },
            beskrivelse: {
              no: "Autoritative kilder og kontrollerte utdrag er nødvendige.",
              en: "Authoritative sources and controlled excerpts are necessary.",
            },
          },
          {
            tittel: { no: "Samtalekontekst krever bevisst design", en: "Conversation context needs conscious design" },
            beskrivelse: {
              no: "Oppfølging og temaskift må håndteres eksplisitt.",
              en: "Follow-up and topic shifts must be handled explicitly.",
            },
          },
          {
            tittel: { no: "Tillit krever kilder og testing", en: "Trust requires sources and testing" },
            beskrivelse: {
              no: "Kildehenvisninger, kontroll og flernivåtesting — ikke én grønn test alene.",
              en: "Source references, checks and multi-level testing — not one green test alone.",
            },
          },
          {
            tittel: { no: "Synlighet påvirker nytten", en: "Visibility affects usefulness" },
            beskrivelse: {
              no: "Velkomst og enkel start påvirker om besøkende oppdager produktet.",
              en: "Welcome and an easy start affect whether visitors discover the product.",
            },
          },
        ],
      },
    ],
    relevans: {
      heading: { no: "Kommersielt perspektiv", en: "Commercial perspective" },
      sections: [
        {
          tittel: { no: "Rekrutterere og arbeidsgivere", en: "Recruiters and employers" },
          tekst: {
            no: "Viser at jeg kan utvikle, integrere, teste og forbedre en reell AI-chatbot — ikke bare snakke om teknologi.",
            en: "Shows that I can develop, integrate, test and improve a real AI chatbot — not only talk about technology.",
          },
        },
        {
          tittel: { no: "Potensielle kunder", en: "Prospective clients" },
          tekst: {
            no: "Prosjektet kan danne grunnlag for tilpassede assistenter gjennom Marius Ottesen Consulting — som mulighet, ikke ferdig standardprodukt.",
            en: "The project can provide a basis for tailored assistants through Marius Ottesen Consulting — as a possibility, not a finished standard product.",
          },
        },
        {
          tittel: { no: "Samarbeid og fagmiljø", en: "Collaboration and professional communities" },
          tekst: {
            no: "Kombinerer kommersiell forståelse, produktutvikling og praktisk AI. Row Solutions kan nevnes som relevant kommersiell kontekst uten at Row fremstår som eier av denne chatboten.",
            en: "Combines commercial understanding, product development and practical AI. Row Solutions can be mentioned as relevant commercial context without Row appearing as the owner of this chatbot.",
          },
        },
      ],
    },
    status: {
      heading: { no: "Status og dokumentert kvalitet", en: "Status and documented quality" },
      body: {
        no: "Chatboten er publisert på mariusottesen.no. Siste dokumenterte UX-runde 08R (produksjon ca8f6fc): velkomst, forslag og kontakt i chat. Presentasjonen er oppdatert i 08S. Vi oppgir ikke antall samtaler, leads eller økonomisk effekt uten verifiserte målinger. Tester dokumenterer kvalitetssikring av identifiserte funksjoner — ikke garanti om universell korrekthet.",
        en: "The chatbot is published on mariusottesen.no. Latest documented UX round 08R (production ca8f6fc): welcome, suggestions and contact in chat. Presentation updated in 08S. We do not report conversation counts, leads or financial effect without verified metrics. Tests document quality assurance of identified functions — not a guarantee of universal correctness.",
      },
    },
    skalerbarhet: {
      heading: { no: "Videreutvikling", en: "Further development" },
      platform: {
        heading: { no: "Mulige utvidelser", en: "Possible extensions" },
        punkter: [
          { no: "Mer fleksibel dokumentbasert RAG", en: "More flexible document-based RAG" },
          { no: "Flere godkjente datakilder", en: "More approved data sources" },
          { no: "MCP for kontrollerte integrasjoner", en: "MCP for controlled integrations" },
          { no: "Agentbaserte arbeidsflyter der det gir dokumentert nytte", en: "Agent-based workflows where documented value exists" },
          { no: "Analyse av ubesvarte spørsmål — med personvern", en: "Analysis of unanswered questions — with privacy" },
          { no: "Bedre administrasjon av kunnskapsgrunnlag", en: "Better administration of the knowledge base" },
          { no: "Tilpasning til virksomheter og bransjer", en: "Adaptation for organisations and industries" },
        ],
      },
      tilpasning: {
        heading: { no: "Eksisterende vs. fremtid", en: "Existing vs. future" },
        note: {
          no: "Dagens løsning er hybrid og kunnskapsbasert. Punktene over er muligheter — ikke produksjon i dag.",
          en: "Today's solution is hybrid and knowledge-based. The items above are possibilities — not in production today.",
        },
      },
    },
    methodDisclaimer: {
      no: "Hybrid kunnskapsbasert AI-chatbot — ikke fullskala vektorbasert RAG-plattform eller autonom AI-agent.",
      en: "Hybrid knowledge-based AI chatbot — not a full-scale vector-based RAG platform or autonomous AI agent.",
    },
    avslutning: {
      heading: {
        no: "Vil du utforske hvordan en AI-assistent kan gjøre virksomhetens kunnskap mer tilgjengelig?",
        en: "Want to explore how an AI assistant can make your organisation's knowledge more accessible?",
      },
      body: {
        no: "Marius Ottesen Consulting arbeider med kommersiell utvikling, arbeidsprosesser og praktisk AI. Test chatboten her på nettsiden, eller ta kontakt for en uforpliktende samtale om muligheter og tilpasning.",
        en: "Marius Ottesen Consulting works with commercial development, workflows and practical AI. Try the chatbot on this website, or get in touch for an informal conversation about possibilities and customisation.",
      },
      showContactPrimary: false,
    },
    utvikler,
  },
};