import * as v from "valibot";
import * as fields from "./fields.js";
import { UserResponseSchema } from "./user.js";

export const RefreshResponseSchema = v.object({
  accessToken: v.string(),
  refreshToken: v.string(),
  tokenType: v.literal("Bearer"),
  expiresIn: v.number(),
});

export const RegisterRequestSchema = v.object({
  email: fields.EmailInputSchema,
  username: fields.UsernameInputSchema,
  password: fields.NewPasswordInputSchema,
});

export const RegisterResponseSchema = v.object({
  ...RefreshResponseSchema.entries,
  user: UserResponseSchema,
});

// Добавлять дополнительные проверки для пароля в схеме логина не имеет большого смысла. 
// Нам достаточно того, чтобы пользователь ввел какую-то строку. Сделано это именно для того, 
// чтобы облегчить поддержку кода в будущем. Нет смысла повторно проверять все бизнес-правила.
export const LoginRequestSchema = v.object({
  email: fields.EmailInputSchema,
  password: fields.ExistingPasswordInputSchema,
});

export type RefreshResponse = v.InferOutput<typeof RefreshResponseSchema>;
export type RegisterRequest = v.InferInput<typeof RegisterRequestSchema>;
export type RegisterResponse = v.InferOutput<typeof RegisterResponseSchema>;
export type LoginRequest = v.InferInput<typeof LoginRequestSchema>;
