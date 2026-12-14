"use client";

import { useState } from "react";
import type { PersonalCardInput } from "@/lib/personal-cards";

const fields = [
  {
    name: "en",
    label: "Англійське слово або фраза",
    maxLength: 160,
    required: true,
    lang: "en",
    placeholder: "run into an issue",
  },
  {
    name: "uk",
    label: "Підказка українською",
    maxLength: 200,
    required: true,
    lang: "uk",
    placeholder: "зіткнутися з проблемою",
  },
  {
    name: "example",
    label: "Приклад англійською",
    maxLength: 500,
    lang: "en",
    placeholder: "We might run into an issue during the rollout.",
  },
  { name: "exampleUk", label: "Переклад прикладу", maxLength: 500, lang: "uk", placeholder: "" },
  { name: "note", label: "Нотатка", maxLength: 500, lang: "uk", placeholder: "" },
] as const;

/** Fields of a personal card with a live check that the example contains the target. */
export function PersonalCardFields({ initial }: { initial?: PersonalCardInput }) {
  const [values, setValues] = useState<PersonalCardInput>(
    initial ?? { en: "", uk: "", example: "", exampleUk: "", note: "" },
  );

  return (
    <div className="space-y-4">
      {fields.map((field) => (
        <label key={field.name} className="block space-y-1">
          <span className="font-medium">{field.label}</span>
          <input
            className="input block"
            name={field.name}
            lang={field.lang}
            placeholder={field.placeholder}
            maxLength={field.maxLength}
            required={"required" in field}
            value={values[field.name]}
            onChange={(event) => setValues({ ...values, [field.name]: event.target.value })}
            aria-describedby={field.name === "example" ? "personal-example-hint" : undefined}
          />
          {field.name === "example" && (
            <span id="personal-example-hint" className="block text-sm text-muted">
              За бажанням. Впиши цільове слово або фразу рівно один раз, щоб у вправі на цьому місці
              з’явився пропуск.
            </span>
          )}
        </label>
      ))}
    </div>
  );
}
