import type { FastifyRequest } from "fastify";
import type { JwtVerifyFunction } from "@fastify/jwt";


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
