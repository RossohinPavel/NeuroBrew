import { ENV } from "../config/index.js";
import type { FastifyJWTOptions } from "@fastify/jwt";


interface SessionPayload {
  userId: number;
  jti?: string;
  iat?: number;
  exp?: number;
}

declare module "@fastify/jwt" {
  interface FastifyJWT {
    namespaces: "access" | "refresh";
    payload: SessionPayload;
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
