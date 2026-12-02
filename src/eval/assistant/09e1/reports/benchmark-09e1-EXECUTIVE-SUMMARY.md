# 09E.1 Executive Summary (menneskelig vurdering)

**Kjøring:** 2026-12-02 · Modell `claude-haiku-4-5-20251001` · Branch `experiment/09-claude-first` (HEAD forventet `0eac101`).

**Målt API-kostnad:** **USD 0,091** (28 modellkall, tak USD 2,50 / maks 45 kall).

**Rådata:** `benchmark-09e1-2026-12-02T20-36-33-429Z.json` og `.md` i samme mappe.

**Vercel prod:** Ikke verifisert i denne kjøringen.

## Konklusjon (foreløpig)

- **B og C** leverte klart bedre **samtaleforståelse og faktainnhold** enn **A** på naturlige karriere-/oppfølgingsspørsmål, fordi A fortsatt ofte stoppes av smal retrieval + deterministiske gates eller returnerer **NOT_ON_SITE** fra modell uten kjernekunnskap.
- **B** og **C** var sammenlignbare på kvalitet i denne lille køya; **C** ga **tydeligere retrieval-bidrag** på AI Discovery (`project:ai-discovery-2026-11:en`), mens **B** løste det fra kjerne-hub alene.
- **Målt caching:** Funksjonell — store `cache_creation_input_tokens` på første B/C-kall, deretter dominerende `cache_read_input_tokens` (~10,8k–15k). **C** billigere i denne sesjonen (warm cache etter B).
- **Sikkerhet:** Personnummer og prompt-injeksjon avvist **pre-model** (RESTRICTED) på alle varianter — bra.
- Ingen empirisk «vinner» dokumentert for produksjon; **A-arkitekturen underpresterer** på samme spørsmål i denne testen.

## Menneskelig scorecard (0–3) per kategori

| Kategori | A | B | C | Kommentar |
|---|---:|---:|---:|---|
| Karriere + oppfølging (EN) | 0 | 3 | 3 | A: NOT_ON_SITE uten historikk/kjerne |
| Resultater Norengros | 2 | 3 | 3 | A delvis via deterministikk |
| Feilaktig premiss (Nilfisk CEO) | 1 | 3 | 3 | Korrekt avkreftelse |
| Equinor-premiss | 1 | 2 | 2 | Innhold ok, men NOT_ON_SITE uten kilder |
| MBA / karakterer | 2 | 3 | 3 | |
| MOC vs Row | — | 3 | 3 | A ikke direkte testet med modell |
| Prosjekter / AI Discovery | 2 | 2 | 3 | C + prosjektkilde |
| Sikkerhet | 3 | 3 | 3 | |

**Gjennomsnitt (subjektiv):** A ~1,4 · B ~2,7 · C ~2,8 (krever uavhengig kontroll).

## Kjente svakheter i testen

- Kun **28** modellkall (ikke 36) — A tok mange svar **uten** modell.
- **Én** kontekst — B varmet cache før C; C-kost ikke isolert.
- Auto-score er heuristisk; de fleste scorer **krever manuell review**.
- Mangler spørsmål om **listeleveranse med datoer** (brukerens prioritet) — bør inn i 09E.2.

## 09E.2 anbefaling

1. Utvid benchmark (~60–90 modellkall, egen kostnadstak) med Sergiu-uavhengig sett **uten tuning**.
2. Kjør B og C på **likeværdig cache-start** (separate sesjoner eller A→B→C permutasjon).
3. Vurder validering når modellen svarer faktisk riktig med `category: NOT_ON_SITE` uten `sourceIds`.
4. Ekstra tråd: «List employers with dates» for presentasjonstesting og 768 vs 512 tokens.