# Automated decision-making and AI audit (Privacy Act APP 1.7–1.9)

Audited 11 December 2026 against the code in `app/`, `lib/`, `src/`, `components/`. Every row below was read in code; nothing is
inferred from product copy. Fields marked "client-supplied" are whatever the browser posts, so the list is the maximum the route accepts.

"Solely" = the output is produced and shown/acted on with no human step. "Substantially assists" = a person (the visitor, LogiVisa staff or an agent)
then decides, but relies on the output. No decision here is a legal determination: visa grants and refusals are made only by the Department of Home Affairs.

## A. AI model calls (all go to OpenAI via `api.openai.com`; no other AI vendor is called)

| # | Feature / file | Personal information sent to OpenAI | Decision role | Retention / training controls in code |
|---|---|---|---|---|
| A1 | Report assistant: `app/api/chat/route.ts` ← `components/LogiAIAssistant.tsx` | Last 16 chat messages (free text), `reportData.user` reduced to occupation, current country, age (**name and email are no longer sent**, `buildReportContext`), `targetVisa`, `pointsEstimate` | Substantially assists (answers inform the user's planning); output is post-filtered by `sanitizeAnswer` | None set. Provider's API terms apply |
| A2 | Knowledge chat: `app/api/knowledge-chat/route.ts` → `lib/chat/handler.ts`, `lib/chat/deps.ts`, `lib/chat/profile.ts`, `lib/chat/prompts.ts` | The question (free text); a profile summary built from the saved report / quick profile: current visa, occupation, points and breakdown, residence facts, skills-assessment fee. Question text is also sent to a GPT pre-call (keyword expansion) and to the embeddings API for retrieval | Substantially assists | None set |
| A3 | Assistant page: `app/[locale]/(main)/assistant/actions.ts` → `lib/ai/generate-grounded-answer.ts` | The free-text message + retrieved public visa/state data (no profile) | Substantially assists | None set |
| A4 | ANZSCO Classifier: `app/api/anzsco-classify/route.ts` ← `components/AnzscoClassifier.tsx` | **Whole CV text** (up to 20,000 chars; names, employers, contact details if the user pastes them); a second call sends the first 8,000 chars for keyword extraction | Substantially assists (suggests an occupation code and a confidence figure) | None set |
| A5 | ANZSCO Matcher: `app/api/anzsco-match/route.ts` ← `components/AnzscoMatcher.tsx` | **CV text** (up to 20,000 chars) + target occupation | Substantially assists (match %, matched/missing duties) | None set |
| A6 | Document Analyzer: `app/api/document-analyze/route.ts` ← `components/DocumentAnalyzer.tsx` | The **uploaded document** (image, or text of a PDF up to 14,000 chars: passport, English test, skills assessment) + `leadData` = full name, email, occupation, English level, age, current country, target visa | **Solely** for the VALID / EXPIRED / MISMATCH status: rule code in `resolveValidation` compares dates and scores the model extracted. The model's own status is used when the rules do not apply | None set |
| A7 | Premium strategy narrative: `lib/ai/generate-premium-strategy.ts` | The whole `ReadinessReport` as JSON | Would substantially assist | **Not wired to any production route**: the only caller is `scripts/test-personas.ts`. Do not describe it as live |
| A8 | Admin tooling: `lib/admin-data/translate.ts`, `lib/admin-data/source-update/propose.ts`, `lib/document-processor.ts` | Staff-supplied public source text only | n/a | No visitor personal information |

## B. Deterministic engines (no AI model; run on our servers, or in the browser for the calculators)

| # | System / file | Personal information used | Decision role |
|---|---|---|---|
| B1 | Readiness engine: `lib/readiness/engine.ts` (`runReadinessEngine`, `src/lib/readiness-engine.ts`), called from `full-check/actions.ts`, `lib/chat/quick-profile-api.ts`, `lib/reports/refresh-report.ts` | Age, passport country, current country, occupation, English level, qualification level and whether awarded/regional in Australia, STEM response, onshore/offshore experience years, annual salary, sponsor/family status, estimated budget, timeline, main goal, preferred pathway/state, biggest concern, course name/CRICOS/completion (students), NOC/CRS inputs (Canada) | **Solely**: points estimate, per-visa gate status (`eligible` / `not_eligible_now` / `conditional` / `next_step_required`), pathway scores, risk indicators, next steps |
| B2 | `lib/readiness/assessment-state.ts` (`buildAssessmentState`), `points-actions.ts`, `points-booster.ts` | Same as B1 | **Solely**: occupation eligibility flag, points total, points-gap actions |
| B3 | Ranking: `lib/readiness/ranked-pathways.ts`, `pathway-ranking.ts`, `pathway-scores.ts`, `visa-gates.ts` | Same as B1 | **Solely**: ranked/recommendable pathways, blocked flags (for example age 45+ or no valid English) |
| B4 | Points calculators: `lib/readiness/visa-points-calculator.ts`, `app/[locale]/(main)/points-calculator/actions.ts`; Canada `lib/points/calculate-canada-crs.ts` | Age range, English level, qualification, onshore/offshore experience, NAATI, Professional Year, regional study, partner skills, occupation | **Solely**: points result. Not stored by the server action |
| B5 | Lead intent score: `buildLeadQuality` in `lib/readiness/engine.ts` | Whether English is valid, occupation match, timeline, goal, form completeness | **Solely**: `leadScore` / `leadTier` (High / Moderate / Low intent), saved on the `leads` and report rows |
| B6 | Internal lead tier: `lib/readiness/internal-lead-tier.ts` (`computeInternalLeadTier`) called in `full-check/actions.ts` | Age, English level, points, occupation eligibility, employment and STEM data confirmed | **Solely**: Hot / Warm / Cold. Cold (including every applicant aged 45+ or with no valid English) triggers no staff follow-up email; Hot/Warm sends `sendInternalLeadTierEmail` to LogiVisa staff |
| B7 | Referral routing: `resolveReferralAgent` in `full-check/actions.ts`; `lib/crm/leads.ts`; `app/[locale]/(portal)/agent/pool/actions.ts` | `?ref=` cookie (agent id), report, lead tier | Assignment from the cookie is automatic; the pool is claimed by agents manually. Details go to the agent **only if the consent box naming the agent is ticked** (append-only consent log; see terms §) |
| B8 | Agent lead report label: `lib/readiness/agent-lead-notice.ts` | n/a | States the report is "automated … not reviewed or assessed by a migration agent" |

## C. Other recipients of personal information (not decision-making)

| Recipient | Data | Where in code |
|---|---|---|
| Resend (email) | name, email, report link, lead-tier summary to staff | `lib/email/*` |
| Stripe (payments) | email, product, referral attribution; card data stays with Stripe | `app/api/checkout`, `lib/stripe/*`, `app/api/stripe/*` |
| Neon Postgres (database) | everything stored: form answers, reports, leads, IP address on reports | Prisma + Drizzle |
| Google Analytics 4, Meta Pixel | page views/events only after consent, production hosts only; URLs rebuilt from an allow-list; no name, email, answers or report links | `lib/analytics/policy.ts`, `components/analytics/*` |
| Migration agents | name, email, phone and report, only with ticked consent | `lib/crm/*`, consent log |

## D. Gaps found against the existing policy text

1. **There is no Privacy Policy page.** Footer "Privacy" → `/legal`, which holds one card ("privacy-referral", 3 sentences about agent referral consent). `terms-content.tsx` points to "the Privacy section on the Legal page". Nothing there mentions AI, OpenAI, automated scoring, lead tiers, analytics, Resend/Stripe, storage or access/correction rights.
2. `LeadMagnetForm` and the consent banner link "privacy information" to `/legal`, so they point at the same incomplete text.
3. The Terms (§6, §8) describe "AI Tools" and say outputs are informational, but do not say which provider, what is sent, or that scoring is automatic.
4. ~~A1 sent name and email to OpenAI~~ — **fixed**: `buildReportContext` now forwards only occupation, current country and age. The consent banner sentence "We do not send your name, email, answers…" is about analytics vendors only; do not let the policy imply it covers OpenAI.
5. A4/A5/A6 send raw CVs and identity documents to OpenAI with no redaction; the policy must say so plainly.
6. ~~`PdfDownloadModal`/`LeadMagnetForm` said details are "not shared with third parties"~~ — **fixed**: now "used to send this guide and handled in accordance with our Privacy Policy". The cookie banner and `LeadMagnetForm` privacy links now point to `/privacy`.

## E. Founder decisions / unverifiable from code (not stated in the policy)

- OpenAI account settings (data-sharing/retention opt-outs, zero-retention) are configured in OpenAI's dashboard, not in this repo: **DOĞRULANAMADI**. The policy only says inputs are handled under OpenAI's API terms.
- No data-retention period is set anywhere in code: **DOĞRULANAMADI**. The policy states the founder's wording only (kept as long as needed to provide the service, or until a deletion request to hello@logivisa.com); it names no number.
- Legal entity name and ABN: `lib/legal/controller.ts` holds `legalName`/`abn` as null; `/privacy` shows them only once set. Location (Brisbane, Queensland) and contact are shown.
