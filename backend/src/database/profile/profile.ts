import { bytea, integer, varchar } from "drizzle-orm/pg-core";
import { type InferInsertModel, type InferSelectModel } from "drizzle-orm";
import { profileSchema } from "./schema.js";
import { user } from "../user/user.js";


/*
 * Первичный ключ userId ограничивает аккаунт одним профилем.
 */
export const profile = profileSchema.table("profile", {
  userId: integer()
    .primaryKey()
    .references(() => user.id, { onDelete: "cascade" }),
  name: varchar({ length: 64 }),
  bio: varchar({ length: 1024 }),
  location: varchar({ length: 255 }),
  avatar: bytea(),
});

export type ProfileInsert = InferInsertModel<typeof profile>;
export type ProfileSelect = InferSelectModel<typeof profile>;
