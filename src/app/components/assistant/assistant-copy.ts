import type { Lang } from "../../LanguageContext";
import {
  PUBLIC_CONTACT_EMAIL,
  PUBLIC_CONTACT_PAGE,
  PUBLIC_CONTACT_PHONE_DISPLAY,
  PUBLIC_CONTACT_PHONE_E164,
} from "../../data/public-contact-knowledge";

export type AssistantUiCopy = {
  launcherLabel: string;
  title: string;
  subtitle: string;
  aiDisclaimer: string;
  intro: string;
  placeholder: string;
  /** Shown above the input — UI follows site lang; answers follow question lang. */
  bilingualHint: string;
  welcomeTitle: string;
  welcomeGreeting: string;
  welcomeBody: string;
  welcomeOpenChat: string;
  welcomeClose: string;
  contactPhoneDisplay: string;
  contactPhoneTel: string;
  contactEmail: string;
  contactPageLabel: string;
  send: string;
  sending: string;
  close: string;
  startOver: string;
  contactCta: string;
  sourcesHeading: string;
  suggestions: string[];
  showMoreSuggestions: string;
  hideExtraSuggestions: string;
  toggleSuggestions: string;
    errors: {
    tooLong: string;
    disabled: string;
    rateLimited: string;
    generic: string;
    timeout: string;
    modelUnavailable: string;
    validationFailed: string;
    empty: string;
  };
  contactHref: string;
};

const COPY: Record<Lang, Omit<AssistantUiCopy, "contactHref">> = {
  no: {
    launcherLabel: "Utforsk Marius",
    title: "Marius' digitale assistent",
    subtitle: "Kompetanse, rådgivning og AI-prosjekter",
    aiDisclaimer: "Dette er en AI-assistent. Svarene bygger på godkjent innhold på nettstedet.",
    intro:
      "Hei! Velg et forslag nedenfor, eller skriv ditt eget spørsmål om ledererfaring, consulting, AI-prosjekter eller kontakt.",
    placeholder: "Skriv spørsmålet ditt …",
    bilingualHint: "Still spørsmål på norsk eller engelsk.",
    welcomeTitle: "Marius' digitale assistent",
    welcomeGreeting: "Hei! 👋",
    welcomeBody:
      "Vil du vite mer om Marius' ledererfaring, kompetanse, rådgivning eller AI-prosjekter? Still gjerne et spørsmål, så hjelper jeg deg videre.",
    welcomeOpenChat: "Still et spørsmål",
    welcomeClose: "Lukk velkomst",
    send: "Send",
    sending: "Tenker …",
    close: "Minimér chat",
    startOver: "Start på nytt",
    contactCta: "Kontakt Marius",
    sourcesHeading: "Kilder på nettstedet",
    suggestions: [
      "Hva er Marius' ledererfaring?",
      "Hva tilbyr Marius Ottesen Consulting?",
      "Hvilke AI-prosjekter har han utviklet?",
      "Hvordan kan jeg kontakte Marius?",
    ],
    contactPhoneDisplay: PUBLIC_CONTACT_PHONE_DISPLAY,
    contactPhoneTel: PUBLIC_CONTACT_PHONE_E164,
    contactEmail: PUBLIC_CONTACT_EMAIL,
    contactPageLabel: "Kontaktside",
    showMoreSuggestions: "Vis flere forslag",
    hideExtraSuggestions: "Skjul ekstra forslag",
    toggleSuggestions: "Forslag",
    errors: {
      tooLong: "Spørsmålet er for langt. Kort det ned og prøv igjen.",
      disabled: "AI-assistenten er ikke tilgjengelig akkurat nå. Bruk kontaktskjemaet i stedet.",
      rateLimited:
        "Du har sendt mange spørsmål på kort tid. Vent litt før du prøver igjen.",
      generic: "Noe gikk galt. Prøv igjen om litt, eller kontakt Marius direkte.",
      timeout: "Det tar dessverre litt for lang tid å hente svaret. Prøv gjerne igjen.",
      modelUnavailable:
        "Beklager, AI-assistenten er midlertidig utilgjengelig. Prøv gjerne igjen om litt.",
      validationFailed:
        "Assistenten klarte ikke å formatere svaret. Prøv igjen om litt, eller bruk lenkene på nettstedet.",
      empty: "Skriv et spørsmål før du sender.",
    },
  },
  en: {
    launcherLabel: "Explore Marius",
    title: "Marius' digital assistant",
    subtitle: "Skills, advisory services and AI projects",
    aiDisclaimer: "This is an AI assistant. Answers are based on approved content on the site.",
    intro:
      "Hi! Pick a suggestion below, or type your own question about leadership experience, consulting, AI projects or contact.",
    placeholder: "Type your question …",
    bilingualHint: "Ask in Norwegian or English.",
    welcomeTitle: "Marius' digital assistant",
    welcomeGreeting: "Hi! 👋",
    welcomeBody:
      "Want to learn more about Marius' leadership experience, skills, advisory work or AI projects? Ask a question and I'll point you to relevant information on the site.",
    welcomeOpenChat: "Ask a question",
    welcomeClose: "Dismiss welcome",
    send: "Send",
    sending: "Thinking …",
    close: "Minimize chat",
    startOver: "Start over",
    contactCta: "Contact Marius",
    sourcesHeading: "Sources on the site",
    suggestions: [
      "What is Marius' leadership experience?",
      "What does Marius Ottesen Consulting offer?",
      "Which AI projects has he built?",
      "How can I contact Marius?",
    ],
    contactPhoneDisplay: PUBLIC_CONTACT_PHONE_DISPLAY,
    contactPhoneTel: PUBLIC_CONTACT_PHONE_E164,
    contactEmail: PUBLIC_CONTACT_EMAIL,
    contactPageLabel: "Contact page",
    showMoreSuggestions: "Show more suggestions",
    hideExtraSuggestions: "Hide extra suggestions",
    toggleSuggestions: "Suggestions",
    errors: {
      tooLong: "Your question is too long. Please shorten it and try again.",
      disabled: "The AI assistant is not available right now. Please use the contact form instead.",
      rateLimited:
        "You've sent several questions in a short time. Please wait a moment before trying again.",
      generic: "Something went wrong. Try again shortly, or contact Marius directly.",
      timeout: "Unfortunately it is taking too long to fetch an answer. Please try again.",
      modelUnavailable:
        "Sorry, the AI assistant is temporarily unavailable. Please try again in a little while.",
      validationFailed:
        "The assistant could not format a valid answer. Try again shortly, or use the links on the site.",
      empty: "Enter a question before sending.",
    },
  },
};

export function getAssistantUiCopy(lang: Lang): AssistantUiCopy {
  return { ...COPY[lang], contactHref: PUBLIC_CONTACT_PAGE[lang] };
}