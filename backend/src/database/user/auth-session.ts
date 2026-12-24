import { integer, timestamp, uuid, varchar } from "drizzle-orm/pg-core";
import { user } from "./user.js";
import { userSchema } from "./schema.js";


export const authSession = userSchema.table("auth_session", {
  id: uuid()
    .primaryKey(),
  userId: integer()
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  refreshTokenHash: varchar({ length: 64 })
    .notNull()
    .unique(),
  createdAt: timestamp({ withTimezone: true })
    .notNull(),
  expiresAt: timestamp({ withTimezone: true })
    .notNull(),
  revokedAt: timestamp({ withTimezone: true }),
});
