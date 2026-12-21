import type { CookieSerializeOptions } from "@fastify/cookie";
import { ENV } from "../../config/index.js";


export const refreshTokenCookieName = "refresh-token";

export const refreshTokenCookieOption = {
  httpOnly: true,
  secure: ENV.NODE_ENV === "production",
  sameSite: "lax",
  path: "/auth/web/refresh",
  // Срок хранения cookie определяется сроком действия refresh JWT (sign.expiresIn).
  maxAge: 30 * 24 * 60 * 60,
} satisfies CookieSerializeOptions;
