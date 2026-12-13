# Buildcashline — Frontend product implementation brief

## Mission and scope
Act as a senior frontend engineer and financial product designer. Build a polished frontend for an AI construction cost-to-complete platform. Buildcashline is a configurable working name, not a verified trademark. The supplied executive summary is the product authority. This is not a quotation checker, bookkeeping tool, generic project manager or construction agency. It helps developers decide how much funding remains necessary, when cash may run short and what recovery actions could change that outcome.

Deliver the public marketing website and a navigable application frontend. Do not build a backend, database, authentication service, AI integration, payment integration, OCR service or document-processing engine. Do not claim these services work. Use typed interfaces and clean integration boundaries for later implementation. No dummy text, fake customer data, fabricated results, testimonials, logos, statistics or contact details. Empty states must explain the actual next action. A clearly labelled, user-operated calculator may calculate real results from user-entered assumptions; never present those as AI forecasts.

## Audience and commercial model
Target small and mid-sized property developers with residential buildings already under construction, initially in Nigeria. The developer or finance lead makes funding and purchase decisions; quantity surveyors, project managers and accountants validate inputs. Present the intended commercial model: a fixed-fee first project review, then a monthly subscription per active project for updated forecasts, alerts and scenario comparisons. Do not invent prices or activate checkout. Provide a pricing page describing inclusions and billing basis, with a genuine contact or product exploration action; disclose that pricing is not yet available if no approved pricing exists.

## Public website
- Home: immediately explain remaining cost, funding runway and recovery decisions. Headline: “Know what it will take to finish.” Supporting copy: “Bring your construction budgets, invoices, payments and progress records together to understand your remaining funding needs, anticipate cash shortfalls and compare recovery options.” Describe intended AI capabilities honestly as planned while backend is absent. Primary CTA: Explore the workspace. Secondary: How it works.
- How it works: explain upload, reconciliation, confirmation, forecasting and scenario comparison in a concise sequence.
- Features: source-linked reconciliation, commitments, cost-to-complete, cash runway, forecast changes and recovery options. Explain why cash timing differs from final cost.
- Pricing: initial review and recurring active-project model, without invented prices.
- About Us: mission, audience and decision-support philosophy; no invented team or credentials.
- Contact Us: accessible name, email, subject and message form. Until an actual endpoint is configured, clearly indicate that online submission is unavailable; never show fake success. No fabricated email, address or phone.
- Privacy and Terms: accurate frontend-stage disclosures and clear distinction between current and intended functionality; do not assert nonexistent storage, security certifications, contractual terms or processing. Mark legal review requirements in developer documentation, not as public lorem ipsum.
- Navigation and footer: real routes, responsive navigation, consistent brand and CTA. No dead links or fake social accounts.

## Application information architecture
Use a separate app shell with project switcher, project navigation, breadcrumb and contextual actions. Routes: /app, /app/projects/new, /app/projects/[id]/overview, /documents, /reconciliation, /forecast, /scenarios, /decisions, /settings (under project), and /app/billing. Local-only project creation may persist non-sensitive metadata in browser storage with explicit disclosure; do not persist uploaded financial documents or confidential data. No fake login or authorization. The workspace keeps project setup in the browser and is not an account system.

### Project setup
Collect project name, location (optional), currency (NGN default, configurable), approved budget, start date, target completion date, reporting date and funding inputs where known. Unknown values remain null, not zero. Validate dates and nonnegative monetary values. Explain each field. Allow users to edit or delete locally created project metadata. Do not require irrelevant inputs.

### Document centre
Provide categories: approved budget/BOQ, purchase orders, invoices, payment records, progress reports and funding records. Design drag/drop and file selection with file type and size validation, local filename/size display, removal and category selection. No upload or extraction claims: files are selected locally only. Discourage real sensitive records while files stay on the device. Do not show fake AI processing or progress. Future document records include source ID, version, date, currency, page/sheet/row locator, extraction status and review status.

### Reconciliation and verification
Design a table and detail panel for budget lines, related orders, invoices, payments and progress evidence. Provide filters for matched, unmatched, conflicting, missing and confirmed records. Show source references and version history only when supplied by a future service. Without records, show an informative empty state. Define UI contracts for reviewer confirmation, correction, rejection and notes; do not simulate completed AI reconciliation. Prevent double counting by distinguishing commitments, invoices and payments against the same obligation. Preserve originals and audit corrections. Flag duplicates, currency differences, tax/retention ambiguities, scope changes and missing evidence. Do not infer physical progress from payments alone.

### Forecast workspace
Design a decision-first overview with approved budget, paid-to-date, unpaid commitments, estimated uncommitted work, contingency, estimated final cost, cost variance, available funding, remaining cash requirement and projected funding gap. Each figure must have an as-of date, basis and source drilldown when available. Show unknown as “Not available” rather than fabricated values. Use a monthly cash flow chart with opening cash, expected inflows, planned outflows and closing balance; identify the first month with negative closing balance only when sufficient inputs exist. Show uncertainty and missing inputs. A funding shortfall is not the same as cost overrun. Forecast changes should compare two actual versions and show attributable drivers, not invented explanations.

### Scenario comparison
Support a local, explicitly manual calculator for user-entered assumptions: current available cash, monthly inflows and outflows, remaining obligations and proposed timing/cost adjustments. Provide baseline and scenario side-by-side, editable inputs, reset and clear results. Scenarios include additional funding, supplier payment deferral and eligible scope deferral. Deferral shifts cash timing and may change final cost; new funding improves liquidity but does not itself reduce construction cost. Require user input for fees, revised cost and schedule effects; do not assume a delay is feasible or safe. Show total cost impact, near-term cash impact, first shortfall month and completion date impact separately. Unknown schedule impact stays unknown. No AI recommendation or automatic decision approval. Never suggest deferring safety-critical or legally required work.

### Decision record and collaboration
Design future-facing contracts for reviewer roles, decision rationale, source evidence, approvals and version snapshots. Keep controls disabled or clearly unavailable until backed by real services. Local manual scenario notes may be editable and removable. No invented collaborators or activity feed. Billing page explains planned review/subscription model without mock invoices or payment success.

## Calculation and data contracts
Use integer minor units or a decimal-safe money library. Currency formatting via Intl.NumberFormat; never aggregate mixed currencies without explicit conversion. Separate actual paid, remaining committed, uncommitted estimate and risk allowance. Illustrative calculation definitions for manual inputs: remaining cost = unpaid commitments + estimated uncommitted work + remaining contingency; estimated final cost = paid-to-date + remaining cost, assuming mutually exclusive categories. Monthly closing cash = opening cash + confirmed/assumed inflows - planned outflows. Funding gap = maximum cash deficit over modeled horizon, distinct from remaining cost. Document assumptions, distinguish actuals from estimates, and avoid double counting deposits, credits, retentions and taxes. Missing data must block dependent outputs rather than silently substitute zero. Do not imply a calculator replaces professional QS or finance review.

Define TypeScript contracts for Project, DocumentReference, BudgetLine, Commitment, Invoice, Payment, ProgressRecord, ReconciliationIssue, SourceReference, ForecastVersion, CashFlowMonth, Scenario, Decision and Review. Use nullable fields and discriminated statuses. Define repository interfaces for future APIs; keep implementation local and honest. No network calls to invented endpoints.

## Engineering approach
Inspect existing repository first; preserve useful conventions. Prefer Next.js App Router, TypeScript strict mode, Tailwind and accessible primitives if starting fresh. Use reusable chart/table components, form validation, route-level error boundaries and responsive layouts. Keep marketing and workspace components distinct. No theme provider or toggle. Use semantic HTML, keyboard navigation, accessible chart summaries, visible focus and reduced-motion support. Avoid unnecessary dependencies. Keep source files and configuration organized. Use local assets with documented licenses. No secrets in frontend code.

## Acceptance tests
1. Every public route renders with finished, truthful copy; About and Contact are complete and reachable.
2. Mobile navigation, project creation, local file selection/removal and manual calculator work without a backend.
3. No fake project data appears on initial load. Unknown financial metrics are not zeroed.
4. Scenario calculations are tested for missing inputs, negative closing balances, deferral, funding injection and cost changes.
5. Charts never show invented values; empty states remain useful and accessible.
6. No fake authentication, uploads, AI results, checkout or contact success.
7. No theme toggle, broken links, placeholder imagery, horizontal overflow or console errors.
8. Build, lint and typecheck pass. Document remaining backend integration points and launch blockers in README.

The final frontend should make the future product immediately understandable while remaining truthful about what is implemented today.
