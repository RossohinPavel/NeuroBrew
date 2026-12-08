import * as v from "valibot";
import * as fields from "./fields.js";


export const LookupUserQuerySchema = v.object({
  username: fields.UsernameInputSchema,
});

export const PublicUserResponseSchema = v.object({
  id: v.number(),
  email: v.string(),
  username: v.string(),
  createdAt: v.string(),
});

export type LookupUserQuery = v.InferInput<typeof LookupUserQuerySchema>;
export type PublicUserResponse = v.InferOutput<typeof PublicUserResponseSchema>;
