# Buildcashline

Buildcashline helps a property developer see what it will still cost to finish, when cash may run short, and how a recovery action would change cost, cash and the completion date separately.

The public site is [buildcashline.com](https://buildcashline.com). Messages go to help@buildcashline.com.

This repository is the website and the project workspace. It does not include a database, authentication, document extraction, a saved-forecast service or card payments.

## What the site does

- Public pages: home, how it works, features, pricing, about, contact, privacy and terms.
- A workspace for projects kept in this browser. Setup metadata is stored in `localStorage`.
- File selection by category, with type and size checks. File contents are not transmitted or saved.
- Cost, cash and scenario worksheets. Blank amounts stay unknown. They are not treated as zero, and the results are arithmetic on the figures entered.
- Scenario notes stored in this browser, which can be removed.

## Contact delivery

Set `NEXT_PUBLIC_CONTACT_ENDPOINT` to a URL that accepts a JSON POST with `name`, `email`, `subject` and `message`. The form shows a success state only when that URL returns a successful response.

When the variable is unset, Submit opens the visitor’s email application with the message addressed to help@buildcashline.com. That is not reported as a delivered message.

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

New funding changes cash. It changes construction cost only by fees and a revised cost the user enters. A deferral moves cash between months. Schedule impact stays unknown until it is entered. The worksheet does not decide that a delay is feasible or safe, and it is not a reason to defer safety-critical or legally required work.

## Integration boundaries

Replace these local boundaries when services exist. Do not point them at invented endpoints.

| Boundary | Current behaviour | Future responsibility |
| --- | --- | --- |
| `ProjectRepository` in `lib/domain/repositories.ts` | `lib/storage/local-store.ts` stores setup metadata in the browser | Project records for an authenticated account |
| `DocumentRepository` | Returns no records. The document screen lists files selected in the tab | Storage, versions, source locators and extraction |
| `ReconciliationRepository` | Returns no lines | Matched lines, issues, confirmations and corrections with the original preserved |
| `ForecastRepository` | Returns no saved forecast | Versioned forecasts, cash series and attributable changes between versions |
| `DecisionRepository` | Returns no approval record | Rationale, evidence, reviewer role, approval and the forecast version |
| `ScenarioNoteRepository` shape | Notes in `localStorage` | Notes attached to a saved scenario |
| `ContactGateway` | `lib/contact/deliver.ts` posts to `NEXT_PUBLIC_CONTACT_ENDPOINT`, or opens a mailto | The inbox at help@buildcashline.com |
| `BillingGateway` | No card checkout | An agreed fee and a payment provider |

Domain types live in `lib/domain/types.ts`.

## Images

`public/images/hero-structure.jpg`, `about-courtyard.jpg` and `frame-detail.jpg` are original photographs made for this interface. They do not show a client project. The site says so next to the pictures. Fonts are IBM Plex Sans, IBM Plex Mono and Newsreader, self-hosted through `next/font`.

The mark is a petrol field, a chalk structure and a burnt-orange cash line. `app/icon.svg` is the browser icon. `public/favicon.ico` and `public/apple-touch-icon.png` cover older browsers and home-screen shortcuts.
