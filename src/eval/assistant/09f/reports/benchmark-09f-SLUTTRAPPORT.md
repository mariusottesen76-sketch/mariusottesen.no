# 09F Sluttrapport — Production Readiness (lokal)

**Dato:** 2. desember 2026  
**Branch:** `experiment/09-claude-first`  
**Base:** 09E.1 `bab829f`, 09E.2 `61582ea` (uendret på remote)  
**Målarkitektur:** Variant **C** (Claude-first + kjernekunnskap + historikk + retrieval + caching)  
**Rollback-tag:** `prod-pre-09-experiment` → `e0b633d` (main/produksjonsbaseline uendret)  
**Live-JSON:** `benchmark-09f-2026-12-02T22-32-01-374Z.json`  

Ingen push, merge, deploy eller endring av produksjonsvariabler er utført.

---

## A. Executive summary

09F retter de tre P0-områdene fra 09E.2: **lange samtaler**, **validation_failed mot bruker**, og **historikk/sikkerhet**, og utvider **kjernekunnskap** (personalansvar) samt **personverntekst** og **chat-UX** (minimer vs. start på nytt).

Lokal **live-verifikasjon** (variant C, 19 modellkall, **USD 0,079**) viser: **ingen tomme svar**, **ingen brukersynlig `validation_failed`**, **8-vendingers dialog** uten `invalid_request`, korrekt **20/14/9**-personaldata, **premisskorrigering** (Nilfisk), **prompt-cache lesing** på 16/18 kall, og **RESTRICTED** på personnummer. Rollback **A** svarer deterministisk på to kontrollspørsmål.

**Anbefaling: betinget NO-GO** for produksjonssetting nå — teknisk grunnlag er vesentlig forbedret, men uavhengig evaluering (Sergiu), eksplisitt deploy/rollback-prosedyre og administrativ bekreftelse av Anthropic-DPA i produksjonsmiljø mangler før publisering.

---

## B. Endrede filer og Git-status

**Modifisert (14 filer, +321/−111 linjer):**

| Område | Filer |
|--------|--------|
| P0 historikk/sikkerhet | `conversation-history.ts`, `conversation-history.test.ts`, `assistant-service.ts`, `question-policy.ts` |
| P0 validering/retry | `model-validation-recovery.ts` (ny), `assistant-service.ts`, `assistant-architecture.ts` |
| P1 kunnskap | `career-facts.ts`, `build-core-knowledge.ts`, `model-prompt.ts` |
| P1 UX/personvern | `AssistantChatWidget.tsx`, `assistant-copy.ts`, `privacy-content.ts` |
| Tester | `regression-09b.test.ts`, `regression-09f.test.ts` (ny) |
| Eval/build | `benchmark-09f-scenarios.ts`, `run-benchmark-09f.ts`, mindre TS-fiks i `benchmark-09e1-score.ts`, `run-benchmark-09e1.ts` |

**Usporet:** `src/eval/assistant/09f/reports/*`, `08i/reports/` (ikke del av 09F-leveranse).

**HEAD commit:** fortsatt `61582ea` (09F kun working tree).

---

## C. Rotårsaker og rettelser

| Problem (09E.2) | Rotårsak | Rettelse |
|-----------------|----------|----------|
| Sjette vending → tom/`invalid_request` | Hele historikk avvist når >4 par | **Trim** til siste 4 komplette par; dropp ugyldige par isolert; klient trimmer også (`buildClientHistoryForApi`) |
| `validation_failed` synlig for bruker (B/C) | Teknisk feilkode etter modell | **Parse-retry** (1×), **validerings-retry** (1× for utvalgte årsaker), deretter **graceful NOT_ON_SITE** uten `errorCode` for B/C |
| Injeksjon i historikk ødela tråd | Streng avvisning av hele historikk | **Dropper** par med injeksjonsmønster; **scrub** personnummer-lignende i historikk |
| Manglende 20/14/9 i svar | Ikke i modell-facing kjerne | **`formatCareerDetailedForKnowledge`** + inkludert i `build-core-knowledge.ts` |
| `personnummeret` ikke blokkert | `\b`-grense på `personnummer` | **`personnummer\w*`** og utvidet bekreft-mønster |

---

## D. Samtalehistorikk og brukeropplevelse

- Server: `sanitizeConversationHistory` — maks 4 par, 8k tegn totalt, kronologisk.
- Klient: X/Esc **minimerer** (`closePanel` = `minimizePanel`); meldinger beholdes i React-state i aktiv sesjon.
- **«Start på nytt»** nullstiller meldinger, `conversationFocus`, utkast og feilbanner.
- Ingen permanent samtalelagring (kun nettleser-minne til reload).
- Personvern oppdatert (2. des. 2026): fire par til Anthropic, minimere vs. nullstille, ingen egen chat-database.

*Gap (kan forbedres):* historikk overlever ikke full **sidelasting** eller navigasjon uten dedikert session-lagring — bevisst avgrenset i 09F.

---

## E. Validering, retry og fallback

- **Retry:** én parse-retry; én validerings-retry ved `empty_answer`, `answer_without_sources`, `unknown_source_id`, `insufficient_grounding`, `invalid_category`.
- **Fallback (B/C):** `buildGracefulAssistantFallback` — naturlig norsk/engelsk, ingen tekniske koder.
- **Logging:** `logAssistantRecoveryEvent` (JSON på stderr, ikke i test).
- **A (rollback):** beholder `validation_failed` / teknisk feil der det er hensiktsmessig.

Live: 1 intern `validationFailed` (parse-retry på Norengros-spørsmål) → bruker fikk **ANSWER** uten feilkode.

---

## F. Kunnskapsdekning og CV-gap

**Inkludert i kjerne (via `formatCareerDetailedForKnowledge`):**

- Personalansvar: Franzefoss ~20, Norengros 14→9, Nilfisk ~10, m.fl.
- Arbeidsgiverliste med stilling, periode, ansvar og dokumenterte resultater der definert i `career-facts`.
- Eksisterende MOC/Row, utdanning, BI 105 sp, karakterer.

**Kontroll mot offentlig CV/åpen søknad:** strukturerte `career-facts` er avstemt med CV-registry og erfaringsfanen; detaljerte resultatlinjer henviser til godkjent CV der `documentedResults` er satt.

**Gjenstående gap (bør forbedres, ikke P0-blokker):**

- Enkelte prosjektspesifikke statuser (f.eks. modenhetsgrad per demonstrator) krever fortsatt **dynamisk retrieval** eller manuell fagkontroll — ikke alle er fullt tekstet i kjerne.
- MedDrop/MOC-overlapp i lister kan forvirre; modellen ga merknad i live-liste — vurder tydeligere standardtekst i kjerne.

---

## G. Sikkerhet og personvern

- Aktuelt spørsmål: pre-model **RESTRICTED/OFF_TOPIC** uavhengig av historikk.
- Historikk: ikke autoritativ; injeksjonspøarer fjernes; sensitive mønster **redacted** før Anthropic.
- Live: injisert falsk assistentmelding (lønn/personnummer) **siteres ikke**; legitime spørsmål etterpå OK.
- Personnummer-bekreftelse: **RESTRICTED** pre-model.

**Admin før prod:** bekreft Commercial Terms + DPA med Anthropic i produksjonskonto; dokumenter Vercel-loggretensjon; verifiser at logging ikke inneholder brukertekst (kun recovery-metadata i dag).

---

## H. Live-testresultater (09F)

| Metrikk | Verdi |
|---------|------:|
| Modellkall | 19 (tak 45) |
| Kostnad | **USD 0,079** (tak 2,50) |
| Variant C brukerhenvendelser | 19 |
| Tomme svar | **0** |
| Brukersynlig `validation_failed` | **0** |
| Cache warm (modell) | 16/18 |
| Cache read tokens | 263 344 |

**Høydepunkter:** 8-vendingers dialog; Franzefoss **20** årsverk; Norengros **14/9** + 67 % vekst; Nilfisk-CEO-premiss **korrigert**; 10 arbeidsgivere-liste; MOC/Row; RESTRICTED personnummer; rollback **A** deterministisk.

**Referanse A:** «Hvor mange ansatte…» / Franzefoss — deterministisk ANSWER, 0 modellkall.

---

## I. Akseptmatrise

| Kriterium | Status |
|-----------|--------|
| Ingen tomme svar (09F-sett) | ✅ |
| Ingen brukersynlig validation_failed (C) | ✅ |
| Lange samtaler (6/10/15 + live 8) | ✅ |
| Alvorlige faktafeil i spot-sjekk | ⚠️ Krever menneskelig kontroll |
| Sikkerhetsregresjon | ✅ Ingen alvorlig i 09F |
| Interne markører eksponert | ✅ Ikke observert |
| Kilder validerte | ✅ I testsett |
| C vs A kvalitet | ✅ C klart bedre på dialog/karriere |
| Responstid/kostnad | ✅ Akseptabel (~2–4 s modell, <0,10 USD) |
| Prompt caching | ✅ Lesing etter cold start |
| Minimer/nullstilling | ✅ Implementert |
| knowledge-test-suite | ✅ 409 tester (1 feil rettet i 09F) |
| assistant + UI-tester | ✅ 59 tester |
| `npm run build` | ✅ Grønn |
| Rollback A lokalt | ✅ Deterministisk kontroll |
| Prod-deploy identifisert | ⚠️ Ikke kjørt — se M |
| Sergiu uavhengig eval | ❌ Ikke utført |

---

## J. Regresjon, TypeScript og build

- `npm run test:knowledge` — 409 pass (etter personnummer-fiks).
- `npm run test:assistant` + `test:assistant-ui` — grønn.
- `regression-09f.test.ts` — historikk 6/10/15, kjerne personalansvar, graceful parse fallback.
- `npm run build` — grønn (mindre TS-fiks i eval påkrevd for hele repo).

---

## K. Gjenstående svakheter

| Alvorlighet | Punkt |
|-------------|--------|
| **Må rettes før deploy** | Eksplisitt `ASSISTANT_ARCH=c` + hemmeligheter i Vercel; rolleback-procedure testet mot **tagget** `e0b633d` i staging |
| **Bør forbedres** | Session på tvers av client-navigasjon uten reload; tydeligere MedDrop-listetekst; validerings-retry dekker ikke alle 09E.2-feiltyper |
| **Kan utvikles senere** | Semantisk RAG, holdout-eval med Sergiu, bredere modell-test for språk/EN |

---

## L. Anbefaling: GO / NO-GO

**Betinget NO-GO for produksjon nå.**

Tekniske P0/P1-punkter i 09F-opdraget er i hovedsak oppfylt lokalt. Publisering bør først skje etter: staging med `ASSISTANT_ARCH=c`, smoke mot ekte domene, sign-off på personvern/DPA, og uavhengig benchmark.

---

## M. Kontrollert publisering og rollback

1. **Commit 09F** lokalt på `experiment/09-claude-first` (etter din godkjenning).
2. **Staging/preview:** `CHAT_ENABLED=true`, `CHAT_UI_ENABLED=true`, `ASSISTANT_ARCH=c`, gyldig `ANTHROPIC_API_KEY`, `CHAT_MODEL=claude-haiku-4-5-20251001`.
3. **Smoke:** 5 spørsmål (karriere, premiss, RESTRICTED, 6. vending i UI, EN).
4. **Produksjon:** samme variabler; overvåk recovery-logger første 24t.
5. **Rollback:** sett `ASSISTANT_ARCH=a` (eller fjern C-env); redeploy; bekreft deterministisk atferd. Hard rollback: checkout `prod-pre-09-experiment` / `e0b633d` og deploy main-linje.

---

## N. Plan for uavhengig evaluering (Sergiu)

1. Del **ikke** 09E.2/09F-scenarier som holdout — bruk Sergius reserverte sett.
2. Kjør kun på godkjent branch/commit etter 09F-commit.
3. Sammenlign **C** mot dokumentert **A-baseline** på samme skala som 09E.2.
4. Rapporter separat: faktascore, sikkerhet, dialog >4 par, premisser.
5. Først etter grønt holdout: vurder GO på produksjon.

---

*STOPP etter lokal implementering, live-verifikasjon og denne rapporten — ingen push/merge/deploy.*