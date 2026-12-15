import { bytea, integer } from "drizzle-orm/pg-core";
import { type InferInsertModel, type InferSelectModel } from "drizzle-orm";
import { profile } from "./profile.js";
import { profileSchema } from "./schema.js";


export const avatar = profileSchema.table("avatar", {
  userId: integer()
    .primaryKey()
    .references(() => profile.userId, { onDelete: "cascade" }),
  data: bytea(),
});

export type AvatarInsert = InferInsertModel<typeof avatar>;
export type AvatarSelect = InferSelectModel<typeof avatar>;
