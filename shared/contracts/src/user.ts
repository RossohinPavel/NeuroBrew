import * as v from "valibot";

// Данные пользователя в ответах API.
export const UserResponseSchema = v.object({
  id: v.number(),
  email: v.string(),
  username: v.string(),
  createdAt: v.string(),
});

export type UserResponse = v.InferOutput<typeof UserResponseSchema>;
