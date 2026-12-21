import * as v from "valibot";
import * as fields from "./fields.js";

export const RegisterRequestSchema = v.object({
  email: fields.EmailInputSchema,
  username: fields.UsernameInputSchema,
  password: fields.NewPasswordInputSchema,
});

// Добавлять дополнительные проверки для пароля в схеме логина не имеет большого смысла. 
// Нам достаточно того, чтобы пользователь ввел какую-то строку. Сделано это именно для того, 
// чтобы облегчить поддержку кода в будущем. Нет смысла повторно проверять все бизнес-правила.
export const LoginRequestSchema = v.object({
  email: fields.EmailInputSchema,
  password: fields.ExistingPasswordInputSchema,
});

export const TokenResponseSchema = v.object({
  accessToken: v.string(),
  refreshToken: v.string(),
  tokenType: v.literal("Bearer"),
  expiresIn: v.number(),
});

export const WebTokenResponseSchema = v.omit(TokenResponseSchema, ["refreshToken"]);

export type TokenResponse = v.InferOutput<typeof TokenResponseSchema>;
export type WebTokenResponse = v.InferOutput<typeof WebTokenResponseSchema>;
export type RegisterRequest = v.InferInput<typeof RegisterRequestSchema>;
export type LoginRequest = v.InferInput<typeof LoginRequestSchema>;
