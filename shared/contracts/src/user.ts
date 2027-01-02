import * as v from "valibot";
import * as fields from "./fields.js";

// Данные пользователя в ответах API.
export const UserResponseSchema = v.object({
  id: v.number(),
  username: v.string(),
  avatarUuid: v.nullable(v.pipe(v.string(), v.uuid())),
});

export const ChangeUsernameRequestSchema = v.object({
  username: fields.UsernameInputSchema,
});

export const ChangeEmailRequestSchema = v.object({
  email: fields.EmailInputSchema,
});

export const ChangePasswordRequestSchema = v.object({
  oldPassword: fields.ExistingPasswordInputSchema,
  newPassword: fields.NewPasswordInputSchema,
});

// Профиль текущего пользователя; незаполненные поля возвращаются со значением null.
export const ProfileResponseSchema = v.object({
  userId: v.number(),
  name: v.nullable(v.string()),
  bio: v.nullable(v.string()),
  location: v.nullable(v.string()),
});

// При обновлении профиля требуется хотя бы одно поле; значения null допустимы.
export const PatchProfileRequestSchema = v.pipe(
  v.object({
    name: v.optional(v.nullable(v.string())),
    bio: v.optional(v.nullable(v.string())),
    location: v.optional(v.nullable(v.string())),
  }),
  v.minEntries(1),
);

export type UserResponse = v.InferOutput<typeof UserResponseSchema>;
export type ChangeUsernameRequest = v.InferInput<typeof ChangeUsernameRequestSchema>;
export type ChangeEmailRequest = v.InferInput<typeof ChangeEmailRequestSchema>;
export type ChangePasswordRequest = v.InferInput<typeof ChangePasswordRequestSchema>;
export type ProfileResponse = v.InferOutput<typeof ProfileResponseSchema>;
export type PatchProfileRequest = v.InferInput<typeof PatchProfileRequestSchema>;
