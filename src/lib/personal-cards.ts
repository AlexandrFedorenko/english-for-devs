import "server-only";
import { randomUUID } from "node:crypto";
import { z } from "zod";
import type { DeckCard } from "@/content";
import { pictureForAny } from "@/content/pictures";
import { normalize } from "./check";
import { getDb } from "./db";
import { exampleMatches } from "./personal-card-text";
import { newCard, serialize } from "./srs";

/** Validation of a personal card as submitted by the form. */
export const PersonalCardFields = z
  .object({
    en: z.string().trim().min(1).max(160).regex(/[a-z]/i),
    uk: z.string().trim().min(1).max(200),
    example: z.string().trim().max(500),
    exampleUk: z.string().trim().max(500),
    note: z.string().trim().max(500),
  })
  .superRefine((fields, context) => {
    if (fields.example && exampleMatches(fields.example, fields.en).length !== 1) {
      context.addIssue({
        code: "custom",
        path: ["example"],
        message: "Приклад має містити англійське слово або фразу рівно один раз.",
      });
    }
    if (!fields.example && fields.exampleUk) {
      context.addIssue({
        code: "custom",
        path: ["exampleUk"],
        message: "Додай англійський приклад або очисть його переклад.",
      });
    }
  });

export type PersonalCardInput = z.infer<typeof PersonalCardFields>;

export interface PersonalCard extends PersonalCardInput {
  id: string;
  archived: number;
  revision: number;
}

const columns = "id, en, uk, example, example_uk AS exampleUk, note, archived, revision";

export function getPersonalCards(): PersonalCard[] {
  return getDb()
    .prepare(`SELECT ${columns} FROM personal_cards ORDER BY rowid DESC`)
    .all() as PersonalCard[];
}

export function getPersonalCard(id: string): PersonalCard | undefined {
  return getDb().prepare(`SELECT ${columns} FROM personal_cards WHERE id = ?`).get(id) as
    PersonalCard | undefined;
}

export function toDeckCard(card: PersonalCard): DeckCard {
  const picture = pictureForAny(card.en);
  return {
    ...(picture && { picture }),
    id: card.id,
    en: card.en,
    uk: card.uk,
    example: card.example || card.en,
    exampleUk: card.exampleUk,
    note: card.note || undefined,
    source: "personal",
  };
}

export function savePersonalCard(
  fields: PersonalCardInput,
  editing?: Pick<PersonalCard, "id" | "revision">,
  now: Date = new Date(),
) {
  const db = getDb();
  return db
    .transaction(() => {
      const existing = editing ? getPersonalCard(editing.id) : undefined;
      if (editing && !existing) return "missing";
      if (editing && existing?.revision !== editing.revision) return "changed";

      const enKey = normalize(fields.en);
      const ukKey = normalize(fields.uk);
      const duplicate = db
        .prepare("SELECT 1 FROM personal_cards WHERE en_key = ? AND uk_key = ? AND id <> ?")
        .get(enKey, ukKey, existing?.id ?? "");
      if (duplicate) return "duplicate";

      const { en, uk, example, exampleUk, note } = fields;
      const fresh = newCard(now);
      if (!existing) {
        const cardId = `personal:${randomUUID()}`;
        db.prepare(
          "INSERT INTO card_state (card_id, due, state, fsrs, created_at) VALUES (?, ?, ?, ?, ?)",
        ).run(cardId, fresh.due.toISOString(), fresh.state, serialize(fresh), now.toISOString());
        db.prepare(
          `
        INSERT INTO personal_cards (id, en, uk, example, example_uk, note, en_key, uk_key)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `,
        ).run(cardId, en, uk, example, exampleUk, note, enKey, ukKey);
        return "saved";
      }

      db.prepare(
        `
      UPDATE personal_cards SET en = ?, uk = ?, example = ?, example_uk = ?, note = ?,
        en_key = ?, uk_key = ?, revision = revision + 1 WHERE id = ?
    `,
      ).run(en, uk, example, exampleUk, note, enKey, ukKey, existing.id);

      if (normalize(existing.en) !== enKey || normalize(existing.uk) !== ukKey) {
        db.prepare("UPDATE card_state SET due = ?, state = ?, fsrs = ? WHERE card_id = ?").run(
          fresh.due.toISOString(),
          fresh.state,
          serialize(fresh),
          existing.id,
        );
      }
      return "saved";
    })
    .immediate();
}

export function setPersonalCardArchived(id: string, archived: boolean) {
  getDb()
    .prepare(
      `
    UPDATE personal_cards SET archived = ?, revision = revision + 1 WHERE id = ? AND archived <> ?
  `,
    )
    .run(Number(archived), id, Number(archived));
}
