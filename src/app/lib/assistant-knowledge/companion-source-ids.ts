import type { Lang } from "../../LanguageContext";
import { ASSISTANT_LIMITS } from "./assistant-config";

/**
 * Sikrer at brede spørsmål får både profil og CV (og ev. erfaring) i SOURCE — uten egne svar per spørsmål.
 */
export function expandSourceIdsForQuestion(question: string, lang: Lang, ids: string[]): string[] {
  const q = question.trim();
  if (!q) return ids;

  const home = `tab:home:${lang}`;
  const cv = `tab:cv:${lang}`;
  const experience = `tab:experience:${lang}`;
  const results = `tab:results:${lang}`;

  const competency =
    /\b(kjernekompetanse|core\s+competen\w*|kompetanse|competen\w*|hva\s+er\s+han\s+god|what\s+is\s+he\s+good|budsjett|budget|rekrutter|recruit|strategisk\s+ledelse|strategic\s+leadership|forretningsutvikling|business\s+development|lederkompetanse|leadership\s+competen)\b/i.test(
      q
    );

  const academic =
    /\b(karakter\w*|grade\w*|gpa|studiepoeng|credit\w*|utdanning|education|masterkurs|akademisk\w*|academic|siviløkonom)\b/i.test(q);

  const employers =
    /\b(arbeidsgiver\w*|employer\w*|alle\s+stilling|full\s+stilling|karriere|career\s+history|meddrop)\b/i.test(q);

  const leadershipBlend =
    /\b(salg|sales|drift|operations|operations)\b/i.test(q) && /\b(ai|ki)\b/i.test(q);

  const out = [...ids];
  const add = (id: string, boost = false) => {
    if (!out.includes(id)) {
      if (boost) out.unshift(id);
      else out.push(id);
    } else if (boost) {
      const i = out.indexOf(id);
      out.splice(i, 1);
      out.unshift(id);
    }
  };

  if (competency || leadershipBlend) {
    add(home, true);
    add(cv, true);
  }
  if (academic) {
    add(cv, true);
    add(home);
  }
  if (employers) {
    add(cv, true);
    add(experience);
  }
  if (/\b(resultat\w*|results?|nøkkeltall|key\s+figures)\b/i.test(q) && /\b(marius|han|he|cv)\b/i.test(q)) {
    add(results);
    add(cv);
  }

  return out.slice(0, ASSISTANT_LIMITS.maxSources);
}