# 09F.1 — Staging og handoff til uavhengig test (Sergiu)

**Oppdatert:** 3. desember 2026 (09F.3 samtalekontekst).

## Aktiv preview (variant C)

- **URL:** `https://mariusottesen-3ltvgmp15-marius-ottesens-projects.vercel.app`
- **Inspector:** `https://vercel.com/marius-ottesens-projects/mariusottesen-no/96en8oGShfVTPoQqCa6QwPivsgJD`
- **Forrige preview (09F.2):** `https://mariusottesen-gpelsx8b9-marius-ottesens-projects.vercel.app`
- **Beskyttelse:** Vercel Authentication (pålogging kreves i nettleser uten team-tilgang)
- **Commit:** `14f474d` på `experiment/09-claude-first`
- **Rapporter:** `09F.3-ROOT-CAUSE.md`, `09F.3-SLUTTRAPPORT.md`

### 09F.3 — påkrevd re-test i nettleser

Gjenta flerstegs karriereflyt (MOC → før det → personalansvar «der» → og før det → resultater). Forvent **ingen** avklaring om Franzefoss når den allerede er etablert i tråden.

Denne filen er operativ sjekkliste.

## Mål

Preview/staging med **variant C** uten å endre produksjonsmiljø (som fortsatt skal bruke default **A** eller dagens Vercel-variabler).

## Vercel — miljøvariabler

| Variabel | Preview (staging) | Production (nå) |
|----------|-------------------|-----------------|
| `CHAT_UI_ENABLED` | `true` | som i dag |
| `CHAT_ENABLED` | `true` | som i dag |
| `ASSISTANT_ARCH` | **`c`** | **ikke sett** / `a` |
| `ANTHROPIC_API_KEY` | samme konto som godkjent | må finnes |
| `CHAT_MODEL` | `claude-haiku-4-5-20251001` | som konfigurert |

I Vercel Dashboard: **Settings → Environment Variables** — scope `ASSISTANT_ARCH=c` kun til **Preview**, ikke Production.

## Tilgangsbeskyttelse (anbefalt for Sergiu)

1. Vercel **Deployment Protection** → Enable for **Preview** deployments (password eller Vercel Authentication).
2. Deploy branch `experiment/09-claude-first` etter push (Marius godkjenner).
3. Del **preview-URL** + passord med Sergiu — ikke offentlig lenke.

Alternativ: Vercel **Password Protection** på hele preview-prosjektet under Security.

## Sergiu — testinstruks (kort)

- Kjør **holdout-settet** (ikke 09E/09F-scenarier).
- Bekreft: dialog >4 par, premisser, sikkerhet, norsk/engelsk.
- Rapportér: tomme svar, `validation_failed`-lignende copy, faktafeil, prompt-lekkasje.
- API-probe: `GET /api/assistant` — `enabled` skal være `true` på staging.

## Produksjons-rollback (uendret baseline)

- Tag: `prod-pre-09-experiment` → commit `e0b633d`
- Soft rollback: `ASSISTANT_ARCH=a` eller fjern variabel; redeploy production.
- Hard rollback: deploy `main` @ `e0b633d` eller tilsvarende tag.