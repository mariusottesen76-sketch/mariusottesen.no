import type { Lang } from "../../LanguageContext";
import { getCvFakta, CV_BI_TOTAL_DOCUMENTED_CREDITS } from "../../data/cv-fakta";
import { normalizeExcerptForAssistant } from "./excerpt-voice";
import type { ConversationFocus } from "./conversation-context";
import { detectTopicKeyInText, isTopicFollowUpQuestion } from "./conversation-topic";

function tabCv(lang: Lang): string {
  return lang === "no" ? "tab:cv:no" : "tab:cv:en";
}

function tabHome(lang: Lang): string {
  return lang === "no" ? "tab:home:no" : "tab:home:en";
}

function say(text: string, lang: Lang): string {
  return normalizeExcerptForAssistant(text.trim(), lang);
}

function collectCourseGrades() {
  const grades: { label: string; grade: string; credits?: number }[] = [];
  for (const inst of getCvFakta().institutions) {
    for (const course of inst.courses ?? []) {
      if (course.grade) {
        grades.push({
          label: course.label.no,
          grade: course.grade,
          credits: course.credits,
        });
      }
    }
  }
  return grades;
}

const MARIUS_OR_PRONOUN = /\b(marius|ottesen|han|hans|honom|he|his)\b/i;

/** Korte fakta om karakterer/utdanning — også uten ordet «karakter». */
export function isAcademicGradeOrGpaQuestion(
  question: string,
  focus?: ConversationFocus
): boolean {
  const q = question.trim();
  if (!q) return false;
  if (/\b(undervis\w*|teach\w*|lectur)/i.test(q)) return false;

  if (focus?.topicKey === "education" && isTopicFollowUpQuestion(q, "education")) {
    const explicit = detectTopicKeyInText(q);
    if (explicit && explicit !== "education") return false;
    return true;
  }

  if (/\b(ikke\s+dokumentert|not\s+documented|stemmer\s+det|is\s+that\s+true|sa\s+du\s+tidligere|you\s+said\s+earlier)\b/i.test(q)) {
    return /\b(karakter|grade|gpa|utdanning|education|studiepoeng)/i.test(q) || focus?.topicKey === "education";
  }

  if (
    /\b(karakter\w*|grade\w*|gpa|studiepoeng|credit\w*|a[\s-]?er|how\s+many\s+a'?s?)\b/i.test(q) ||
    /\b(masterkurs|fag\s+på\s+bi|courses?\s+at\s+bi)\b/i.test(q) ||
    /\b(how\s+many|hvor\s+mange).*\b(credit\w*|studiepoeng)\b/i.test(q) ||
    /\b(bi\s+)?credits?\b/i.test(q)
  ) {
    return true;
  }

  if (
    /\b(fått\s+a|(?:got|get)\s+(an?\s+)?a\b|har\s+(marius|han|he)\s+fått\s+a|has\s+he\s+got\s+an?\s+a)/i.test(
      q
    )
  ) {
    return true;
  }

  if (MARIUS_OR_PRONOUN.test(q) && /\b(har\s+(fått|got)|fikk|studerte|utdanning|education)\b/i.test(q)) {
    return /\b(a\b|b\b|karakter|grade|gpa|fag|course|studiepoeng)/i.test(q);
  }

  if (/^\s*(i\s+)?hvilke\s+fag\b/i.test(q) || /^\s*which\s+(courses?|subjects?)\b/i.test(q)) {
    return true;
  }

  return false;
}

export function isAcademicFactCorrectionQuestion(question: string): boolean {
  return (
    /\b(ikke\s+dokumentert|not\s+documented|stemmer\s+det|is\s+that\s+(true|correct)|sa\s+du\s+tidligere|you\s+said\s+(earlier|before)|korriger|correct\s+yourself)\b/i.test(
      question
    ) && /\b(karakter|grade|gpa|utdanning|education)\b/i.test(question)
  );
}

/** Deterministisk svar fra cv-fakta — unngår at modellen benekter dokumenterte karakterer. */
export function tryGroundedAcademicFactsAnswer(
  question: string,
  lang: Lang,
  focus?: ConversationFocus
): { answer: string; sourceIds: string[] } | null {
  if (!isAcademicGradeOrGpaQuestion(question, focus)) return null;

  const courses = collectCourseGrades();
  const gradeA = courses.filter((c) => c.grade === "A");
  const gradeListNo = courses.map((c) => `${c.label} (${c.credits ?? "?"} sp, karakter ${c.grade})`).join("; ");
  const gradeListEn = courses
    .map((c) => `${c.label} (${c.credits ?? "?"} credits, grade ${c.grade})`)
    .join("; ");

  const gpaNote =
    lang === "no"
      ? "University of Utah: GPA 3,78/4,00, beskrevet som tilsvarende A i godkjent CV."
      : "University of Utah: GPA 3.78/4.00, described as equivalent to an A grade on the approved CV.";

  const sources = [tabCv(lang), tabHome(lang)];

  if (isAcademicFactCorrectionQuestion(question)) {
    const text =
      lang === "no"
        ? `Karakterer og akademiske resultater er dokumentert i godkjent CV og i SOURCE for CV-siden — ikke «ikke dokumentert». BI-masterkurs: ${gradeListNo}. ${gpaNote} EMM (90 sp) inngår som programramme; de tre 30-sp-kursene er fordypningskurs innen dette — ikke et ekstra masterprogram.`
        : `Grades and academic results are documented in the approved CV and CV SOURCE — not «undocumented». BI master's courses: ${gradeListEn}. ${gpaNote} The EMM (90 credits) is the programme frame; the three 30-credit courses are specialisations within it — not a separate master's.`;
    return { answer: say(text, lang), sourceIds: sources };
  }

  const followUpSubjects =
    /^\s*(i\s+)?hvilke\s+fag\b/i.test(question) ||
    /^\s*which\s+(courses?|subjects?)\b/i.test(question) ||
    (focus?.topicKey === "education" &&
      isTopicFollowUpQuestion(question, "education") &&
      /\b(fag|kurs|course|subject)\b/i.test(question));

  if (followUpSubjects) {
    const text =
      lang === "no"
        ? `Dokumenterte fag/kurs med karakter (godkjent CV): ${gradeListNo}. ${gpaNote}`
        : `Documented courses/subjects with grades (approved CV): ${gradeListEn}. ${gpaNote}`;
    return { answer: say(text, lang), sourceIds: sources };
  }

  if (/\b(hvor\s+mange\s+a|how\s+many\s+a)\b/i.test(question)) {
    const text =
      lang === "no"
        ? `På dokumenterte BI-masterkurs er det ${gradeA.length} A-karakterer (B på «Kommunikasjon i Organisasjoner»). ${gpaNote} BI studiepoeng totalt ${CV_BI_TOTAL_DOCUMENTED_CREDITS} (90 sp EMM + 15 sp Generative AI for Business; de tre 30-sp-kursene inngår i EMM).`
        : `On documented BI master's courses there are ${gradeA.length} A grades (B on Communication in Organisations). ${gpaNote} Total BI credits ${CV_BI_TOTAL_DOCUMENTED_CREDITS} (90 cr EMM + 15 cr Generative AI for Business; the three 30-cr courses are within EMM).`;
    return { answer: say(text, lang), sourceIds: sources };
  }

  if (/\b(gpa)\b/i.test(question)) {
    const text = lang === "no" ? gpaNote : gpaNote;
    return { answer: say(text, lang), sourceIds: sources };
  }

  if (
    /\b(har\s+(marius|han|he)\s+fått\s+a|fått\s+a|(?:got|get)\s+(an?\s+)?a\b|has\s+he\s+got\s+an?\s+a|did\s+he\s+get\s+an?\s+a)/i.test(
      question
    )
  ) {
    const text =
      lang === "no"
        ? `Ja — dokumenterte A-karakterer på BI-masterkurs: ${gradeA.map((g) => g.label).join(", ")}. ${gpaNote}`
        : `Yes — documented A grades on BI master's courses: ${gradeA.map((g) => g.label).join(", ")}. ${gpaNote}`;
    return { answer: say(text, lang), sourceIds: sources };
  }

  if (
    /\b(masterkurs|fag\s+på\s+bi|courses?\s+at\s+bi|studiepoeng)\b/i.test(question) ||
    /\b(bi\s+)?credits?\b/i.test(question) ||
    /\b(how\s+many|hvor\s+mange).*\b(credit\w*|studiepoeng)\b/i.test(question)
  ) {
    const text =
      lang === "no"
        ? `BI (dokumentert CV): Generative AI for Business (15 sp, A, 2026); Executive Master of Management 90 sp (2011–2015) med fordypningskurs Strategisk Ledelse (30 sp, A), PR Ledelse og Strategisk Kommunikasjon (30 sp, A) og Kommunikasjon i Organisasjoner (30 sp, B) — kursene inngår i EMM. Samlet ${CV_BI_TOTAL_DOCUMENTED_CREDITS} BI-sp.`
        : `BI (approved CV): Generative AI for Business (15 cr, A, 2026); Executive Master of Management 90 cr (2011–2015) with specialisation courses Strategic Leadership (30 cr, A), PR Leadership and Strategic Communication (30 cr, A) and Communication in Organisations (30 cr, B) — courses are within EMM. ${CV_BI_TOTAL_DOCUMENTED_CREDITS} BI credits in total.`;
    return { answer: say(text, lang), sourceIds: sources };
  }

  const text =
    lang === "no"
      ? `Dokumenterte karakterer og utdanning (CV): ${gradeListNo}. ${gpaNote}`
      : `Documented grades and education (CV): ${gradeListEn}. ${gpaNote}`;
  return { answer: say(text, lang), sourceIds: sources };
}