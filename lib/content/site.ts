import { SUPPORT_EMAIL } from "@/lib/content/brand";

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
  "Photograph made for BuildCashline. It shows a structure, not a client project.";

export const faqItems = [
  {
    question: "What does a BuildCashline review answer?",
    answer:
      "How much funding the remaining work still requires, when cash may run short, and how additional funding, a supplier deferral or an eligible scope deferral would change cost, cash and the completion date as separate measures.",
  },
  {
    question: "What records does a project review use?",
    answer:
      "An approved budget or bill of quantities, purchase orders, invoices, payment records, progress reports and funding records. Quantity surveyors, project managers and accountants confirm the inputs. Payments alone are not treated as physical progress.",
  },
  {
    question: "Why is a funding shortfall different from a cost overrun?",
    answer:
      "A cost overrun means the estimated final cost is above the approved budget. A funding shortfall means cash goes negative in a modeled month. A project can be over budget and still have cash, or be within budget and still run out of cash because of timing.",
  },
  {
    question: "What happens to information I enter?",
    answer:
      `Project names, setup figures and scenario notes you save stay in this browser. Files you select are listed on the page and are not transmitted. A contact message is delivered to ${SUPPORT_EMAIL} only when a delivery service accepts it, or when you send the email your mail application prepares.`,
  },
  {
    question: "Can a scenario approve a recovery action?",
    answer:
      "No. Additional funding, supplier deferral and eligible scope deferral are compared from figures you enter. The comparison does not decide whether a deferral is possible, safe or lawful, and it is not a reason to defer safety-critical or legally required work.",
  },
  {
    question: "How is an engagement priced?",
    answer:
      `A first project review is a fixed fee. Monitoring an active project is a monthly subscription covering updated forecasts, shortfall alerts and further scenario comparisons. Fees are quoted for the project. Write to ${SUPPORT_EMAIL}. The website does not take card payments.`,
  },
] as const;
