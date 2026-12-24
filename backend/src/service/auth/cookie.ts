import type { CookieSerializeOptions } from "@fastify/cookie";
import { ENV } from "../../config/index.js";


export const Cookie = {
  accessToken: {
    name: "access-token",
    options: {
      httpOnly: true,
      secure: ENV.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 15 * 60,
    },
  },
  accessTokenExpiredAt: {
    name: "access-token-expired-at",
    options: {
      httpOnly: false,
      secure: ENV.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 30 * 24 * 60 * 60,
    },
  },
  refreshToken: {
    name: "refresh-token",
    options: {
      httpOnly: true,
      secure: ENV.NODE_ENV === "production",
      sameSite: "lax",
      path: "/auth/web/refresh",
      // Срок хранения cookie определяется сроком действия refresh JWT (sign.expiresIn).
      maxAge: 30 * 24 * 60 * 60,
    },
  },
} as const satisfies Record<string, { name: string; options: CookieSerializeOptions }>;
