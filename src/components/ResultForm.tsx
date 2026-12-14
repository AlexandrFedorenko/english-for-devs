"use client";

import { useActionState, useState, type ReactNode } from "react";

/** Form bound to a server action that returns an error message or null; shows the error and a pending state. */
export function ResultForm({
  action,
  label,
  children,
}: {
  action: (error: string | null, data: FormData) => Promise<string | null>;
  label: string;
  children: ReactNode;
}) {
  const [error, submit, pending] = useActionState(action, null);

  return (
    <form action={submit}>
      <fieldset disabled={pending} className="space-y-5">
        {children}
        {error && (
          <p className="text-sm text-bad" role="alert">
            {error}
          </p>
        )}
        <button type="submit" className="btn btn-primary">
          {pending ? "Зберігаємо…" : label}
        </button>
      </fieldset>
    </form>
  );
}

/** Text area for a written answer; `save` sends it with the form as `response`. */
export function TaskResponse({
  label,
  placeholder,
  save = false,
}: {
  label: string;
  placeholder: string;
  save?: boolean;
}) {
  const [value, setValue] = useState("");

  return (
    <label className="block space-y-1">
      <span className="text-sm font-medium">{label}</span>
      <textarea
        name={save ? "response" : undefined}
        required={save}
        maxLength={3000}
        className="input block min-h-28"
        placeholder={placeholder}
        value={value}
        onChange={(event) => setValue(event.target.value)}
      />
    </label>
  );
}
