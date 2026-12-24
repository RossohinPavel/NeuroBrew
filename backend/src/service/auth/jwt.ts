import type { FastifyJWTOptions, JwtVerifyFunction } from "@fastify/jwt";
import { Cookie } from "./cookie.js";
import { ENV } from "../../config/index.js";
import type { FastifyRequest } from "fastify";


interface SessionPayload {
  userId: number;
  sid?: string;
  iat?: number;
  exp?: number;
}

declare module "@fastify/jwt" {
  interface FastifyJWT {
    namespaces: "access";
    payload: SessionPayload;
  }
}

declare module "fastify" {
  interface FastifyRequest {
    accessJwtVerify: JwtVerifyFunction;
  }
}

export const requireAccessToken = (
  request: Pick<FastifyRequest, "accessJwtVerify">,
) => request.accessJwtVerify();

export const accessTokenOption = {
  secret: ENV.JWT_ACCESS_SECRET,
  namespace: "access",
  sign: { expiresIn: "15m" },
  verify: { clockTolerance: 10_000 },
  cookie: { cookieName: Cookie.accessToken.name, signed: false },
} satisfies FastifyJWTOptions;
