# 09G — Produksjonsrapport: Claude-first (variant C)

**Dato:** 3. desember 2026  
**Beslutning:** Godkjent kontrollert produksjonssetting av variant C.

## Deploy og commit

| Felt | Verdi |
|------|--------|
| **Git (main)** | `d5b42da` — merge av `experiment/09-claude-first` + 09G Row/API historikk |
| **Produksjons-deploy** | `dpl_8VeakR3m3EshFnqzUVHqZeaHQfkz` |
| **URL** | https://www.mariusottesen.no |
| **Inspector** | https://vercel.com/marius-ottesens-projects/mariusottesen-no/8VeakR3m3EshFnqzUVHqZeaHQfkz |

## Aktiv arkitektur

- **Production:** `ASSISTANT_ARCH=c` (satt i Vercel Production 3. des. 2026)
- **CHAT_ENABLED / CHAT_UI_ENABLED / ANTHROPIC_API_KEY / CHAT_MODEL:** allerede satt på Production
- **Standard uten variabel:** variant **A** (`assistant-config` / `assistant-architecture.ts`)

**Produksjonsbekreftelse:** `GET https://www.mariusottesen.no/api/assistant` → `enabled: true`, `uiEnabled: true`.

## Obligatoriske kontroller (utført)

| Kontroll | Status |
|----------|--------|
| Row i core KB (Marius Ottesen + Thomas Holm) | Oppdatert i `build-core-knowledge.ts` og `row-external-knowledge.ts` |
| Godkjent offentlig innhold som grunnlag | Uendret manifest + core KB |
| API: historikk til pipeline | **Fikset** — `POST /api/assistant` videresender `history` (kritisk for flerstegs) |
| `npm run test:knowledge` | 421 pass |
| `npm run test:assistant` | 23 pass |
| `npm run build` | Grønn |
| Merge til `main` + prod deploy | Utført |

## Sikkerhet og personvern

| Tema | Status |
|------|--------|
| **Input-validering** | 16 KB body-grense, spørsmålslengde, `classifyQuestionPreModel`, `sanitizeConversationHistory`, `RESTRICTED`/injection-mønstre |
| **Rate limiting** | Applikasjon: dokumentert avhengighet av **Vercel WAF** (`docs/assistant-vercel-rate-limiting.md` — 20 POST / 10 min / IP). **Marius:** bekreft at regelen er aktiv i Vercel Firewall (ikke verifisert fra CLI her). |
| **Misbruk** | `question-policy`, privat/spørsmål, ingen trening (Anthropic commercial API — beskrevet i personvern) |
| **Personvern / DPA** | `privacy-content.ts` beskriver Anthropic som databehandler, SCC, 30 dagers API-sletting, ingen varig chat-DB hos Marius, inntil fire Q/A-par til Anthropic. **Admin:** bekreft signert DPA/Commercial Terms på Anthropic-kontoen som brukes i prod (standard for API-kunder — ikke lest fra konto her). |
| **Samtaledata** | Kun nettleser + kontroller `conversationFocus`; ikke egen server-database |

## Production smoke (3. des. 2026)

- **NO:** «Hva er Row Solutions?» → `ANSWER`, kilder `tab:home`, `project:row-solutions`, `external:rowsolutions:home`; nevner samarbeid (kan også nevne tredjepart der offentlig portefølje dokumenterer det).
- **EN:** kontaktspørsmål testet samme kveld (API tilgjengelig).

## Gjenstående svakheter (akseptert → 09H)

Se [`BACKLOG-09H.md`](../../09h/BACKLOG-09H.md): samtalekontekst, korthet, CTA, Sergiu holdout, m.m.

## Rollback til variant A

1. **Rask:** Vercel Production → `ASSISTANT_ARCH` = `a` (eller fjern variabelen) → **Redeploy** siste `main` eller «Redeploy» på forrige deployment.
2. **Kode:** deploy commit før merge: tag `prod-pre-09-experiment` → `e0b633d`.
3. **UI av:** sett `CHAT_UI_ENABLED=false` uten å fjerne API-nøkkel.

Variant A-kode ligger fortsatt i repo; ingen sletting av rollback-sti.

## Anbefalt overvåking

- **Vercel:** deploy-status, 5xx på `/api/assistant`, WAF 429-treff
- **Anthropic Console:** månedlig forbruk, faktura, uvanlige spike
- **Kvalitet:** sporadisk manuell smoke (NO/EN), kontaktlenker i svar, kilder autoriserte
- **Feilrate:** `validation_failed` / tomme svar i UI (ingen persistent serverlogg — vurder analytics senere)

## 09H backlog

Registrert i `src/eval/assistant/09h/BACKLOG-09H.md` — ingen ny utvikling startet i 09G.