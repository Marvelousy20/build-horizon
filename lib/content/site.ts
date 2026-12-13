export const primaryNav = [
  { href: "/how-it-works", label: "How it works" },
  { href: "/features", label: "Features" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const legalNav = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
] as const;

export const projectNav = [
  { segment: "overview", label: "Overview" },
  { segment: "documents", label: "Documents" },
  { segment: "reconciliation", label: "Reconciliation" },
  { segment: "forecast", label: "Forecast" },
  { segment: "scenarios", label: "Scenarios" },
  { segment: "decisions", label: "Decisions" },
  { segment: "settings", label: "Settings" },
] as const;

export type ProjectSegment = (typeof projectNav)[number]["segment"];

export const imageDisclosure =
  "Original conceptual photograph made for BuildHorizon. It does not show a client project or a real development.";

export const previewNotice =
  "Frontend preview. Project names and setup figures can be stored in this browser. Files you select are not uploaded. Do not enter confidential records. Forecasting, extraction, reconciliation and payments are not connected.";

export const faqItems = [
  {
    question: "Does this website produce an AI forecast today?",
    answer:
      "No. BuildHorizon is intended to use AI to help extract records, reconcile them and prepare a cost-to-complete forecast. None of that runs in this frontend. The calculators here are manual: they use only the assumptions you type, and they say when an amount is unknown.",
  },
  {
    question: "What records would a project review need?",
    answer:
      "An approved budget or bill of quantities, purchase orders, invoices, payment records, progress reports and funding records. Quantity surveyors, project managers and accountants are expected to confirm the inputs. Payments alone are not treated as physical progress.",
  },
  {
    question: "Why is a funding shortfall different from a cost overrun?",
    answer:
      "A cost overrun means the estimated final cost is above the approved budget. A funding shortfall means cash goes negative in a modeled month. A project can be over budget and still have cash, or be within budget and still run out of cash because of timing.",
  },
  {
    question: "What happens to information I enter?",
    answer:
      "Project setup and scenario notes are saved in local storage on this device if you choose to create them. Selected files stay in the browser tab and are discarded when you leave or refresh. Nothing is uploaded, and the contact form cannot send a message.",
  },
  {
    question: "Can the calculator approve a recovery action?",
    answer:
      "No. Additional funding, supplier deferral and eligible scope deferral can be compared from figures you enter. The comparison does not decide whether a deferral is possible, safe or lawful. It will not tell you to defer safety-critical or legally required work.",
  },
  {
    question: "How will pricing work?",
    answer:
      "The intended model is a fixed fee for a first project review, then a monthly subscription for each active project covering updated forecasts, alerts and scenario comparisons. Prices have not been approved, and there is no checkout.",
  },
] as const;
