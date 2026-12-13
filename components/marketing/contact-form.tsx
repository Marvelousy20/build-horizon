"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { TextAreaField, TextField } from "@/components/ui/fields";
import { contactGateway } from "@/lib/gateways/preview-gateways";

interface ContactValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const empty: ContactValues = { name: "", email: "", subject: "", message: "" };

export function ContactForm() {
  const [values, setValues] = useState<ContactValues>(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<string | null>(null);

  function update(key: keyof ContactValues, value: string) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus("The message was not sent. Correct the marked fields.");
      return;
    }
    const result = await contactGateway.submit({
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
    });
    setStatus(result.reason);
  }

  return (
    <form onSubmit={onSubmit} noValidate className="border border-mist bg-paper px-4 py-4 md:px-5">
      <p className="text-[14px] leading-6">Online submission is unavailable. The form checks the fields, then stops. It does not store or send the message.</p>
      <div className="mt-4 grid gap-4">
        <TextField id="contact-name" label="Name" autoComplete="name" value={values.name} error={errors.name} onChange={(event) => update("name", event.target.value)} />
        <TextField id="contact-email" label="Email" type="email" autoComplete="email" value={values.email} error={errors.email} onChange={(event) => update("email", event.target.value)} />
        <TextField id="contact-subject" label="Subject" value={values.subject} error={errors.subject} onChange={(event) => update("subject", event.target.value)} />
        <TextAreaField id="contact-message" label="Message" value={values.message} error={errors.message} onChange={(event) => update("message", event.target.value)} />
      </div>
      <div className="mt-4">
        <Button type="submit">Review message</Button>
      </div>
      <p className="mt-3 text-[14px] leading-6" role="status">
        {status}
      </p>
    </form>
  );
}

function validate(values: ContactValues): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!values.name.trim()) errors.name = "Enter your name.";
  else if (values.name.trim().length > 120) errors.name = "Use 120 characters or fewer.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = "Enter an email address.";
  if (!values.subject.trim()) errors.subject = "Enter a subject.";
  else if (values.subject.trim().length > 160) errors.subject = "Use 160 characters or fewer.";
  if (!values.message.trim()) errors.message = "Enter a message.";
  else if (values.message.trim().length > 5000) errors.message = "Use 5,000 characters or fewer.";
  return errors;
}
