import type { FastifyJWTOptions } from "@fastify/jwt";
import { ENV } from "../config/index.js";


declare module "@fastify/jwt" {
  interface FastifyJWT {
    namespaces: "access" | "refresh";
    payload: { userId: number; iat?: number; exp?: number };
  }
}

export const accessTokenConfig: FastifyJWTOptions = {
  secret: ENV.JWT_ACCESS_SECRET,
  namespace: "access",
  sign: { expiresIn: "15m" },
};

export const refreshTokenConfig: FastifyJWTOptions = {
  secret: ENV.JWT_REFRESH_SECRET,
  namespace: "refresh",
  sign: { expiresIn: "30d" },
};
