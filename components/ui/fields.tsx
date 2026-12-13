import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";

function Hint({ id, children }: { id: string; children?: ReactNode }) {
  if (!children) return null;
  return (
    <span id={id} className="mt-1 block text-[13px] leading-5 text-steel">
      {children}
    </span>
  );
}

function ErrorText({ id, children }: { id: string; children?: string }) {
  if (!children) return null;
  return (
    <span id={id} className="mt-1 block text-[13px] leading-5 text-risk">
      {children}
    </span>
  );
}

export function TextField({
  id,
  label,
  hint,
  error,
  ...props
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
} & InputHTMLAttributes<HTMLInputElement>) {
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const describedBy = [hint ? hintId : null, error ? errorId : null].filter(Boolean).join(" ") || undefined;
  return (
    <label className="block" htmlFor={id}>
      <span className="text-[13px] font-medium">{label}</span>
      <Hint id={hintId}>{hint}</Hint>
      <input id={id} className="rule-input" aria-invalid={error ? true : undefined} aria-describedby={describedBy} {...props} />
      <ErrorText id={errorId}>{error}</ErrorText>
    </label>
  );
}

export function MoneyField({
  id,
  label,
  hint,
  error,
  ...props
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
} & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <TextField
      id={id}
      label={label}
      hint={hint}
      error={error}
      inputMode="decimal"
      autoComplete="off"
      spellCheck={false}
      {...props}
    />
  );
}

export function SelectField({
  id,
  label,
  hint,
  error,
  children,
  ...props
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  children: ReactNode;
} & SelectHTMLAttributes<HTMLSelectElement>) {
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const describedBy = [hint ? hintId : null, error ? errorId : null].filter(Boolean).join(" ") || undefined;
  return (
    <label className="block" htmlFor={id}>
      <span className="text-[13px] font-medium">{label}</span>
      <Hint id={hintId}>{hint}</Hint>
      <select id={id} className="rule-input" aria-invalid={error ? true : undefined} aria-describedby={describedBy} {...props}>
        {children}
      </select>
      <ErrorText id={errorId}>{error}</ErrorText>
    </label>
  );
}

export function TextAreaField({
  id,
  label,
  hint,
  error,
  ...props
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
} & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const describedBy = [hint ? hintId : null, error ? errorId : null].filter(Boolean).join(" ") || undefined;
  return (
    <label className="block" htmlFor={id}>
      <span className="text-[13px] font-medium">{label}</span>
      <Hint id={hintId}>{hint}</Hint>
      <textarea id={id} className="rule-input" aria-invalid={error ? true : undefined} aria-describedby={describedBy} {...props} />
      <ErrorText id={errorId}>{error}</ErrorText>
    </label>
  );
}
