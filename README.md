# BuildHorizon

BuildHorizon is a frontend for a construction financial product. It helps a property developer see what it will still cost to finish, when cash may run short, and how a recovery action would change cost, cash and the completion date separately.

The name is a working name, not a verified trademark.

This repository is the website and the workspace preview. It does not include a backend, a database, authentication, document extraction, a forecast service or payments.

## What works now

- Public pages: home, how it works, features, pricing, about, contact, privacy and terms.
- A workspace for projects created in this browser. Setup metadata is stored in `localStorage`.
- Local file selection by category, with type and size checks. File contents are not uploaded or saved.
- Manual cost, cash and scenario calculators. Blank amounts stay unknown. They are not treated as zero, and the results are not presented as AI forecasts.
- Scenario notes stored in this browser, which can be edited by replacement and removed.

## What does not work yet

- Sign-in, accounts and roles.
- Upload, OCR, extraction and source-linked reconciliation.
- Saved forecast versions, shortfall alerts and reviewer approvals.
- Contact delivery.
- Checkout, invoices and an approved price.

Unknown service figures are shown as “Not available”. The workspace is labelled as a frontend preview.

## Scripts

```bash
npm run dev
npm run build
npm run lint
npm run typecheck
npm test
```

`npm test` runs the money, cash-flow and scenario calculations, including missing inputs, negative closing balances, funding, deferral and cost changes.

## Calculation rules

Amounts are integer minor units. Remaining cost is unpaid commitments plus estimated uncommitted work plus remaining contingency, and those categories must not overlap. Estimated final cost adds paid-to-date. Monthly closing cash is opening cash plus inflows minus outflows. The funding gap is the largest cash deficit in the modeled months. It is not the same figure as remaining cost.

New funding changes cash. It changes construction cost only by fees and a revised cost the user enters. A deferral moves cash between months. Schedule impact stays unknown until it is entered. The calculator does not decide that a delay is feasible or safe, and it is not a reason to defer safety-critical or legally required work.

## Integration boundaries

Replace these local boundaries when services exist. Do not point them at invented endpoints.

| Boundary | Current behaviour | Future responsibility |
| --- | --- | --- |
| `ProjectRepository` in `lib/domain/repositories.ts` | `lib/storage/local-store.ts` stores non-sensitive setup metadata in the browser | Project records for an authenticated account |
| `DocumentRepository` | Returns unavailable. The document screen only lists files selected in the tab | Storage, versions, source locators, extraction status |
| `ReconciliationRepository` | Returns unavailable | Matched lines, issues, confirmations and corrections with the original preserved |
| `ForecastRepository` | Returns unavailable | Versioned forecasts, cash series and attributable changes between versions |
| `DecisionRepository` | Returns unavailable | Rationale, evidence, reviewer role, approval and the forecast version approved |
| `ScenarioNoteRepository` shape | Notes in `localStorage` | Notes attached to a real scenario, if the product keeps them |
| `ContactGateway` | `lib/gateways/preview-gateways.ts` always reports that submission is unavailable | A real inbox |
| `BillingGateway` | Reports that checkout is unavailable | An approved price and a payment provider |

Domain types for projects, documents, budget lines, commitments, invoices, payments, progress, reconciliation issues, sources, forecast versions, scenarios, decisions and reviews live in `lib/domain/types.ts`.

## Images

`public/images/hero-structure.jpg`, `about-courtyard.jpg` and `frame-detail.jpg` are original conceptual photographs made for this interface. They do not show a client project or a real development. The site says so next to the pictures. Fonts are IBM Plex Sans, IBM Plex Mono and Newsreader, self-hosted through `next/font`.

## Launch blockers

- Legal review of the privacy notice and terms before any commercial use. The public pages describe only this preview.
- Trademark clearance for the working name.
- Approved pricing.
- A production contact channel.
- Authentication, authorisation and a decision about where project records are stored.
- Document storage, extraction and a reconciliation workflow that preserves originals and corrections.
- A forecast service that can version results and explain changes from evidence.
- Payments, only after a price and a contract exist.
- A security review. This preview is not a place for confidential client records.
