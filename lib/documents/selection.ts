export const MAX_LOCAL_FILE_BYTES = 20 * 1024 * 1024;

export const DOCUMENT_CATEGORIES = [
  { id: "approved_budget", label: "Approved budget / BOQ" },
  { id: "purchase_order", label: "Purchase orders" },
  { id: "invoice", label: "Invoices" },
  { id: "payment_record", label: "Payment records" },
  { id: "progress_report", label: "Progress reports" },
  { id: "funding_record", label: "Funding records" },
] as const;

export type DocumentCategory = (typeof DOCUMENT_CATEGORIES)[number]["id"];

const ACCEPTED_EXTENSIONS = [".pdf", ".csv", ".xls", ".xlsx", ".png", ".jpg", ".jpeg"];

export interface LocalFileSelection {
  id: string;
  category: DocumentCategory;
  name: string;
  size: number;
  type: string;
}

export function categoryLabel(category: DocumentCategory): string {
  return DOCUMENT_CATEGORIES.find((item) => item.id === category)?.label ?? category;
}

export function validateLocalFile(file: { name: string; size: number }): { ok: true } | { ok: false; message: string } {
  const name = file.name.trim();
  if (!name) return { ok: false, message: "The selected file has no name." };
  const extension = name.includes(".") ? name.slice(name.lastIndexOf(".")).toLowerCase() : "";
  if (!ACCEPTED_EXTENSIONS.includes(extension)) {
    return { ok: false, message: `${name} was not added. Use a PDF, CSV, Excel, PNG or JPEG file.` };
  }
  if (!Number.isFinite(file.size) || file.size < 0) {
    return { ok: false, message: `${name} was not added because its size could not be read.` };
  }
  if (file.size > MAX_LOCAL_FILE_BYTES) {
    return { ok: false, message: `${name} was not added. This preview accepts files up to 20 MB.` };
  }
  return { ok: true };
}

export function formatFileSize(size: number): string {
  if (size < 1024) return `${size} B`;
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(size < 10 * 1024 ? 1 : 0)} KB`;
  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
}
