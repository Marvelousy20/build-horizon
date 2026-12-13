import type { ContactMessage, ContactSubmission } from "@/lib/domain/repositories";
import { SUPPORT_EMAIL } from "@/lib/content/brand";

const ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT?.trim() ?? "";

export function contactUsesDeliveryService(): boolean {
  return ENDPOINT.length > 0;
}

export async function deliverContact(message: ContactMessage): Promise<ContactSubmission> {
  if (!ENDPOINT) {
    const href = mailtoHref(message);
    if (href.length > 1800) {
      return {
        status: "error",
        reason: `This note is too long to open in an email application. Write to ${SUPPORT_EMAIL} with a shorter message.`,
      };
    }
    return { status: "email", href };
  }

  try {
    const response = await fetch(ENDPOINT, {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify({
        name: message.name,
        email: message.email,
        subject: message.subject,
        message: message.message,
      }),
    });
    if (!response.ok) {
      return {
        status: "error",
        reason: `The message was not accepted. Write to ${SUPPORT_EMAIL} instead.`,
      };
    }
    return { status: "accepted" };
  } catch {
    return {
      status: "error",
      reason: `The message could not be delivered. Write to ${SUPPORT_EMAIL} instead.`,
    };
  }
}

function mailtoHref(message: ContactMessage): string {
  const body = `Name: ${message.name}\nEmail: ${message.email}\n\n${message.message}`;
  return `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(message.subject)}&body=${encodeURIComponent(body)}`;
}
