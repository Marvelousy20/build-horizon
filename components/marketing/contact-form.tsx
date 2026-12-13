"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { TextAreaField, TextField } from "@/components/ui/fields";
import { SUPPORT_EMAIL } from "@/lib/content/brand";
import { contactUsesDeliveryService, deliverContact } from "@/lib/contact/deliver";

interface ContactValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type Phase = "idle" | "invalid" | "sending" | "accepted" | "email" | "error";

const empty: ContactValues = { name: "", email: "", subject: "", message: "" };

export function ContactForm() {
  const [values, setValues] = useState<ContactValues>(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [phase, setPhase] = useState<Phase>("idle");
  const [detail, setDetail] = useState<string | null>(null);
  const [mailHref, setMailHref] = useState<string | null>(null);
  const usesService = contactUsesDeliveryService();

  function update(key: keyof ContactValues, value: string) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    setMailHref(null);
    if (Object.keys(nextErrors).length > 0) {
      setPhase("invalid");
      setDetail("The message was not sent. Correct the marked fields.");
      return;
    }
    const payload = {
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
    };
    if (usesService) setPhase("sending");
    const result = await deliverContact(payload);
    if (result.status === "accepted") {
      setPhase("accepted");
      setDetail("Your message was accepted. A reply will come to the email address you entered.");
      setValues(empty);
      return;
    }
    if (result.status === "email") {
      setPhase("email");
      setMailHref(result.href);
      setDetail(`Your email application has this message addressed to ${SUPPORT_EMAIL}. It is delivered when you send it from there.`);
      window.location.href = result.href;
      return;
    }
    setPhase("error");
    setDetail(result.reason);
  }

  return (
    <form onSubmit={onSubmit} noValidate className="border border-mist bg-paper px-4 py-4 md:px-5" aria-busy={phase === "sending"}>
      <p className="text-[14px] leading-6">
        Tell us about a building already under construction and the funding question you need answered.
      </p>
      <div className="mt-4 grid gap-4">
        <TextField id="contact-name" label="Full name" autoComplete="name" value={values.name} error={errors.name} onChange={(event) => update("name", event.target.value)} required />
        <TextField id="contact-email" label="Email address" type="email" autoComplete="email" value={values.email} error={errors.email} onChange={(event) => update("email", event.target.value)} required />
        <TextField id="contact-subject" label="Subject" value={values.subject} error={errors.subject} onChange={(event) => update("subject", event.target.value)} required />
        <TextAreaField id="contact-message" label="Message" value={values.message} error={errors.message} onChange={(event) => update("message", event.target.value)} required />
      </div>
      <div className="mt-4">
        <Button type="submit" disabled={phase === "sending"}>
          {phase === "sending" ? "Sending" : "Submit"}
        </Button>
      </div>
      <p className="mt-3 text-[14px] leading-6" role="status">
        {phase === "sending" ? "Sending your message." : detail}
        {phase === "email" && mailHref ? (
          <>
            {" "}
            <a className="underline decoration-mist underline-offset-4" href={mailHref}>Open the email again</a>
          </>
        ) : null}
      </p>
    </form>
  );
}

function validate(values: ContactValues): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!values.name.trim()) errors.name = "Enter your full name.";
  else if (values.name.trim().length > 120) errors.name = "Use 120 characters or fewer.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = "Enter an email address.";
  if (!values.subject.trim()) errors.subject = "Enter a subject.";
  else if (values.subject.trim().length > 160) errors.subject = "Use 160 characters or fewer.";
  if (!values.message.trim()) errors.message = "Enter a message.";
  else if (values.message.trim().length > 5000) errors.message = "Use 5,000 characters or fewer.";
  return errors;
}
