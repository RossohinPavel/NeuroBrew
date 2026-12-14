import { integer, timestamp, uuid } from "drizzle-orm/pg-core";
import { user } from "./user.js";
import { userSchema } from "./schema.js";


export const authSession = userSchema.table("auth_session", {
  id: uuid()
    .primaryKey(),
  userId: integer()
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  createdAt: timestamp({ withTimezone: true })
    .notNull(),
  expiresAt: timestamp({ withTimezone: true })
    .notNull(),
  revokedAt: timestamp({ withTimezone: true }),
});
