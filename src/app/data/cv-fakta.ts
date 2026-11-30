/**
 * Strukturert CV-fakta i tråd med publisert cv.pdf (se CV_PDF_VERSJON i dokumentasjon.ts).
 * Én kilde for assistentutdrag og validering — ingen særskilte parallelle registre.
 */
import type { Lang } from "../LanguageContext";
import { formatCareerInventoryPlain } from "./career-facts";
import { formatMergedCoreCompetenceBlock } from "./competence-facts";

export type CvCourseFact = {
  label: Record<Lang, string>;
  credits?: number;
  grade?: string;
};

export type CvInstitutionFact = {
  institution: Record<Lang, string>;
  period: Record<Lang, string>;
  headline?: Record<Lang, string>;
  courses?: CvCourseFact[];
  lines?: Record<Lang, string[]>;
};

export type CvEmploymentFact = {
  employer: Record<Lang, string>;
  title: Record<Lang, string>;
  period: Record<Lang, string>;
  notes?: Record<Lang, string>;
};

export type CvFaktaBundle = {
  educationIntro: Record<Lang, string>;
  institutions: CvInstitutionFact[];
  employment: CvEmploymentFact[];
  otherQualifications: Record<Lang, string[]>;
  rolesAndBoards: Record<Lang, string[]>;
};

/** BI samlet i CV: Executive Master of Management 90 sp + Generative AI for Business 15 sp. Tre masterkurs à 30 sp inngår i EMM. */
export const CV_BI_TOTAL_DOCUMENTED_CREDITS = 105;
export const CV_BI_EMM_CREDITS = 90;
export const CV_BI_GENAI_CREDITS = 15;

const bundle: CvFaktaBundle = {
  educationIntro: {
    no: "Gjennomgående svært sterke akademiske resultater innen økonomi, strategi, kommunikasjon og AI.",
    en: "Consistently very strong academic results in economics, strategy, communications and AI.",
  },
  institutions: [
    {
      institution: {
        no: "Handelshøyskolen BI, Oslo, Norway",
        en: "BI Norwegian Business School, Oslo, Norway",
      },
      period: { no: "01.2026 – 06.2026", en: "01.2026 – 06.2026" },
      courses: [
        {
          label: {
            no: "Generative AI for Business (masterkurs)",
            en: "Generative AI for Business (master's course)",
          },
          credits: 15,
          grade: "A",
        },
      ],
    },
    {
      institution: {
        no: "Handelshøyskolen BI, Oslo, Norway",
        en: "BI Norwegian Business School, Oslo, Norway",
      },
      period: { no: "2011 – 2015", en: "2011 – 2015" },
      headline: {
        no: "Executive Master of Management (90 studiepoeng)",
        en: "Executive Master of Management (90 credits)",
      },
      courses: [
        {
          label: { no: "Strategisk Ledelse (masterkurs)", en: "Strategic Leadership (master's course)" },
          credits: 30,
          grade: "A",
        },
        {
          label: {
            no: "PR Ledelse og Strategisk Kommunikasjon (masterkurs)",
            en: "PR Leadership and Strategic Communication (master's course)",
          },
          credits: 30,
          grade: "A",
        },
        {
          label: {
            no: "Kommunikasjon i Organisasjoner (masterkurs)",
            en: "Communication in Organisations (master's course)",
          },
          credits: 30,
          grade: "B",
        },
      ],
    },
    {
      institution: {
        no: "University of Utah, Salt Lake City, USA",
        en: "University of Utah, Salt Lake City, USA",
      },
      period: { no: "1997 – 2001", en: "1997 – 2001" },
      headline: {
        no: "Master of Science in Business Administration / Siviløkonom (GPA: 3,78/4,00, tilsvarende A)",
        en: "Master of Science in Business Administration (GPA: 3.78/4.00, equivalent to an A grade)",
      },
      lines: {
        no: ["Bachelor of Science, Marketing", "Bachelor of Arts, Economics"],
        en: ["Bachelor of Science, Marketing", "Bachelor of Arts, Economics"],
      },
    },
    {
      institution: { no: "University of Oslo, Norway", en: "University of Oslo, Norway" },
      period: { no: "1995 – 1997", en: "1995 – 1997" },
      lines: {
        no: ["Sosialøkonomi grunnfag", "Examen Philosophicum"],
        en: ["Introductory programme in economics (sosialøkonomi grunnfag)", "Examen Philosophicum"],
      },
    },
  ],
  employment: [
    {
      employer: { no: "Marius Ottesen Consulting", en: "Marius Ottesen Consulting" },
      title: { no: "Kommersiell rådgiver og gründer", en: "Commercial adviser and founder" },
      period: { no: "01.2026 – Nåværende", en: "01.2026 – Present" },
    },
    {
      employer: { no: "MedDrop, Oslo", en: "MedDrop, Oslo" },
      title: { no: "Gründer & utvikler", en: "Founder & developer" },
      period: { no: "01.2018 – 06.2026", en: "01.2018 – 06.2026" },
    },
    {
      employer: { no: "Franzefoss Gjenvinning, Oslo", en: "Franzefoss Gjenvinning, Oslo" },
      title: { no: "Nasjonal salgssjef (nasjonal)", en: "National sales director" },
      period: { no: "01.2024 – 12.2025", en: "01.2024 – 12.2025" },
      notes: {
        no: "Leder- og personalansvar for salgsavdelingen med ~20 salgsrådgivere og markedsansvarlige.",
        en: "People leadership for the sales department with ~20 sales advisers and marketing staff.",
      },
    },
    {
      employer: { no: "Norengros Johs. Olsen, Oslo/Gjøvik", en: "Norengros Johs. Olsen, Oslo/Gjøvik" },
      title: { no: "Salgssjef – forbruksvarer (regional)", en: "Sales manager – consumer goods (regional)" },
      period: { no: "01.2019 – 12.2023", en: "01.2019 – 12.2023" },
      notes: {
        no: "HR-ansvar ~14 selgere (2019–2021), ~9 ansatte (2022–2023); 67 % salgsvekst 2019–2023.",
        en: "HR accountability for ~14 sellers (2019–2021) and ~9 staff (2022–2023); 67% sales growth 2019–2023.",
      },
    },
    {
      employer: { no: "Nilfisk, Oslo", en: "Nilfisk, Oslo" },
      title: { no: "Salgssjef (nasjonal)", en: "Sales manager (national)" },
      period: { no: "08.2017 – 12.2018", en: "08.2017 – 12.2018" },
      notes: { no: "Ledet ~10 selgere.", en: "Led ~10 sellers." },
    },
    {
      employer: { no: "Pelagia, Bergen", en: "Pelagia, Bergen" },
      title: { no: "Senior sales manager (Europa, USA & Asia)", en: "Senior sales manager (Europe, USA & Asia)" },
      period: { no: "01.2016 – 09.2017", en: "01.2016 – 09.2017" },
    },
    {
      employer: { no: "Falck Nutec, Bergen", en: "Falck Nutec, Bergen" },
      title: { no: "Key account manager & senior rådgiver (Norge & Norden)", en: "Key account manager & senior adviser (Norway & Nordics)" },
      period: { no: "10.2013 – 12.2015", en: "10.2013 – 12.2015" },
    },
    {
      employer: { no: "Assessit, Bergen", en: "Assessit, Bergen" },
      title: { no: "Senior HR-konsulent / senior rådgiver (regional)", en: "Senior HR consultant / senior adviser (regional)" },
      period: { no: "02.2012 – 11.2013", en: "02.2012 – 11.2013" },
    },
    {
      employer: { no: "Mundipharma, Lysaker", en: "Mundipharma, Lysaker" },
      title: {
        no: "Distriktssjef → product manager → business unit manager / brand manager (nasjonal)",
        en: "District manager → product manager → business unit manager / brand manager (national)",
      },
      period: { no: "11.2001 – 03.2012", en: "11.2001 – 03.2012" },
      notes: {
        no: "Ledet nasjonalt salgsteam med fullt HR-ansvar; lanserte 4 strategisk viktige produkter.",
        en: "Led national sales team with full HR accountability; launched four strategically important products.",
      },
    },
    {
      employer: {
        no: "Diverse selskaper (Hydro Texaco, Stibolt-Norge, T. T. Shop & VBTK)",
        en: "Various companies (Hydro Texaco, Stibolt-Norge, T. T. Shop & VBTK)",
      },
      title: {
        no: "Salgsrepresentant / assisterende butikksjef / tennistrener",
        en: "Sales representative / assistant store manager / tennis coach",
      },
      period: { no: "1993 – 2000", en: "1993 – 2000" },
    },
  ],
  rolesAndBoards: {
    no: [
      "Investor, medeier og styremedlem, Eidsbugarden Hotel AS.",
      "Styre- og ledererfaring fra borettslag og idrettsorganisasjoner.",
    ],
    en: [
      "Investor, co-owner and board member, Eidsbugarden Hotel AS.",
      "Board and leadership experience from housing cooperatives and sports organisations.",
    ],
  },
  otherQualifications: {
    no: [
      "Språk: Norsk (morsmål), engelsk (profesjonelt nivå).",
      "Bodde 5 år i USA/Storbritannia. Førerkort klasse B.",
      "Profesjonelle referanser oppgis på forespørsel.",
    ],
    en: [
      "Languages: Norwegian (native), English (professional level).",
      "Lived 5 years in the USA/UK. Driving licence class B.",
      "Professional references provided on request.",
    ],
  },
};

export function getCvFakta(): CvFaktaBundle {
  return bundle;
}

function formatCourse(course: CvCourseFact, lang: Lang): string {
  const parts = [course.label[lang]];
  if (course.credits != null) {
    parts.push(lang === "no" ? `${course.credits} studiepoeng` : `${course.credits} credits`);
  }
  if (course.grade) {
    parts.push(lang === "no" ? `karakter ${course.grade}` : `grade ${course.grade}`);
  }
  return parts.join(", ");
}

/** Kompakt, men fullstendig CV-tekst for assistentens SOURCE-blokk (synk med cv.pdf). */
export function formatCvAssistantKnowledgeBlock(lang: Lang): string {
  const b = bundle;
  const sections: string[] = [];

  sections.push(lang === "no" ? "Utdanning og akademiske resultater (CV)" : "Education and academic results (CV)");
  sections.push(b.educationIntro[lang]);

  for (const inst of b.institutions) {
    const block: string[] = [`${inst.institution[lang]} (${inst.period[lang]})`];
    if (inst.headline) block.push(inst.headline[lang]);
    if (inst.courses?.length) {
      block.push(...inst.courses.map((c) => `• ${formatCourse(c, lang)}`));
    }
    if (inst.lines?.[lang]?.length) {
      block.push(...inst.lines[lang].map((line) => `• ${line}`));
    }
    sections.push(block.join("\n"));
  }

  sections.push(
    lang === "no"
      ? `BI studiepoeng i CV (uten dobbeltelling): totalt ${CV_BI_TOTAL_DOCUMENTED_CREDITS} = Executive Master of Management ${CV_BI_EMM_CREDITS} sp (2011–2015, inkl. masterkurs Strategisk Ledelse, PR Ledelse og Strategisk Kommunikasjon, Kommunikasjon i Organisasjoner) + Generative AI for Business ${CV_BI_GENAI_CREDITS} sp (2026).`
      : `BI credits on CV (no double counting): ${CV_BI_TOTAL_DOCUMENTED_CREDITS} total = Executive Master of Management ${CV_BI_EMM_CREDITS} cr (2011–2015, including Strategic Leadership, PR Leadership and Strategic Communication, Communication in Organisations) + Generative AI for Business ${CV_BI_GENAI_CREDITS} cr (2026).`
  );

  sections.push(formatMergedCoreCompetenceBlock(lang));

  sections.push(
    lang === "no"
      ? "Arbeidserfaring (kronologisk, godkjent CV — også i career-facts)"
      : "Work experience (chronological, approved CV — see career-facts)"
  );
  sections.push(formatCareerInventoryPlain(lang));

  sections.push(lang === "no" ? "Verv og øvrig" : "Roles and other");
  sections.push(...b.rolesAndBoards[lang]);

  sections.push(lang === "no" ? "Språk og annet" : "Languages and other");
  sections.push(...b.otherQualifications[lang]);

  return sections.filter(Boolean).join("\n\n");
}