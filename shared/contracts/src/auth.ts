import * as v from "valibot";
import * as fields from "./fields.js";
import { UserResponseSchema } from "./user.js";

export const RegisterRequestSchema = v.object({
  email: fields.EmailInputSchema,
  username: fields.UsernameInputSchema,
  password: fields.NewPasswordInputSchema,
});

export const RegisterResponseSchema = v.object({
  status: v.literal("success"),
  message: v.string(),
});

// Добавлять дополнительные проверки для пароля в схеме логина не имеет большого смысла. 
// Нам достаточно того, чтобы пользователь ввел какую-то строку. Сделано это именно для того, 
// чтобы облегчить поддержку кода в будущем. Нет смысла повторно проверять все бизнес-правила.
export const LoginRequestSchema = v.object({
  email: fields.EmailInputSchema,
  password: fields.ExistingPasswordInputSchema,
});

export const LoginResponseSchema = v.object({
  accessToken: v.string(),
  refreshToken: v.string(),
  tokenType: v.literal("Bearer"),
  expiresIn: v.number(),
  user: UserResponseSchema,
});

export const RefreshResponseSchema = v.object({
  accessToken: v.string(),
  refreshToken: v.string(),
  tokenType: v.literal("Bearer"),
  expiresIn: v.number(),
});

export type RegisterRequest = v.InferInput<typeof RegisterRequestSchema>;
export type RegisterResponse = v.InferOutput<typeof RegisterResponseSchema>;
export type LoginRequest = v.InferInput<typeof LoginRequestSchema>;
export type LoginResponse = v.InferOutput<typeof LoginResponseSchema>;
export type RefreshResponse = v.InferOutput<typeof RefreshResponseSchema>;
