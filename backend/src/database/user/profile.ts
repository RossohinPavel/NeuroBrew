import { type InferInsertModel, type InferSelectModel } from "drizzle-orm";
import { integer, varchar } from "drizzle-orm/pg-core";
import { user } from "./user.js";
import { userSchema } from "./schema.js";


/*
 * Первичный ключ userId ограничивает аккаунт одним профилем.
 */
export const profile = userSchema.table("profile", {
  userId: integer()
    .primaryKey()
    .references(() => user.id, { onDelete: "cascade" }),
  name: varchar({ length: 64 }),
  bio: varchar({ length: 1024 }),
  location: varchar({ length: 255 }),
});

export type ProfileInsert = InferInsertModel<typeof profile>;
export type ProfileSelect = InferSelectModel<typeof profile>;
