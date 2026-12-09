import * as v from "valibot";

// Данные пользователя в ответах API.
export const UserResponseSchema = v.object({
  id: v.number(),
  email: v.string(),
  username: v.string(),
  createdAt: v.string(),
});

// Профиль текущего пользователя; незаполненные поля возвращаются со значением null.
export const ProfileResponseSchema = v.object({
  userId: v.number(),
  name: v.nullable(v.string()),
  bio: v.nullable(v.string()),
  location: v.nullable(v.string()),
});

export type UserResponse = v.InferOutput<typeof UserResponseSchema>;
export type ProfileResponse = v.InferOutput<typeof ProfileResponseSchema>;
