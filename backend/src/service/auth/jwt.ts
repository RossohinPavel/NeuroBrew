import { Cookie } from "./cookie.js";
import type { FastifyJWTOptions, JwtVerifyFunction } from "@fastify/jwt";
import { ENV } from "../../config/index.js";
import type { FastifyRequest } from "fastify";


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

declare module "fastify" {
  interface FastifyRequest {
    accessJwtVerify: JwtVerifyFunction;
    refreshJwtVerify: JwtVerifyFunction;
  }
}

type SessionGuard = (
  request: Pick<FastifyRequest, "accessJwtVerify" | "refreshJwtVerify">,
) => Promise<unknown>;

export const requireAccessToken: SessionGuard = (request) => request.accessJwtVerify();

export const requireRefreshToken: SessionGuard = (request) => request.refreshJwtVerify();

export const accessTokenOption = {
  secret: ENV.JWT_ACCESS_SECRET,
  namespace: "access",
  sign: { expiresIn: "15m" },
  verify: { clockTolerance: 10_000 },
  cookie: { cookieName: Cookie.accessToken.name, signed: false },
} satisfies FastifyJWTOptions;

export const refreshTokenOption = {
  secret: ENV.JWT_REFRESH_SECRET,
  namespace: "refresh",
  sign: { expiresIn: "30d" },
  cookie: { cookieName: Cookie.refreshToken.name, signed: false },
} satisfies FastifyJWTOptions;
