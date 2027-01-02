import { bytea, integer, uniqueIndex, uuid } from "drizzle-orm/pg-core";
import { type InferInsertModel, type InferSelectModel } from "drizzle-orm";
import { profileSchema } from "./schema.js";
import { user } from "../user/user.js";


export const avatar = profileSchema.table("avatar", {
  userId: integer()
    .primaryKey()
    .references(() => user.id, { onDelete: "cascade" }),
  uuid: uuid(),
  data: bytea(),
}, (table) => [
  uniqueIndex("avatar_uuid_unique").on(table.uuid),
]);

export type AvatarInsert = InferInsertModel<typeof avatar>;
export type AvatarSelect = InferSelectModel<typeof avatar>;
