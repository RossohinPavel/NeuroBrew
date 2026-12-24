import * as tables from "../../database/index.js";
import { Cookie } from "./cookie.js";
import { FastifyClassPlugin } from "../class-plugin.js";
import type { FastifyInstance } from "fastify";
import { randomUUID } from "node:crypto";
import type { SignPayloadType } from "@fastify/jwt";


export class Auth extends FastifyClassPlugin<Pick<FastifyInstance, "drizzle" | "jwt">> {
  async createSession(userId: number) {
    const sessionId = randomUUID();

    const accessTokenPayload: SignPayloadType = { userId };
    const accessToken = this.server.jwt.access.sign(accessTokenPayload, {
      jti: sessionId,
      mutatePayload: true,
    });
    
    const refreshTokenPayload: SignPayloadType = { userId };
    const refreshToken = this.server.jwt.refresh.sign(refreshTokenPayload, {
      jti: sessionId,
      mutatePayload: true,
    });

    if (
      accessTokenPayload.exp === undefined ||
      refreshTokenPayload.iat === undefined ||
      refreshTokenPayload.exp === undefined
    ) {
      throw new Error("Token timestamps are missing");
    }

    await this.server.drizzle
      .insert(tables.authSession)
      .values({
        id: sessionId,
        userId,
        createdAt: new Date(refreshTokenPayload.iat * 1000),
        expiresAt: new Date(refreshTokenPayload.exp * 1000),
      });

    return {
      accessToken,
      refreshToken,
      tokenType: "Bearer" as const,
      expiresAt: new Date(accessTokenPayload.exp * 1000),
    };
  }

  async createWebSession(userId: number) {
    const session = await this.createSession(userId);
    const expiresAtSeconds = String(session.expiresAt.getTime() / 1000);

    return {
      accessCookie: [
        Cookie.accessToken.name, 
        session.accessToken,
        Cookie.accessToken.options
      ] as const,
      accessExpiredAtCookie: [
        Cookie.accessTokenExpiredAt.name,
        expiresAtSeconds,
        Cookie.accessTokenExpiredAt.options,
      ] as const,
      refreshCookie: [
        Cookie.refreshToken.name, 
        session.refreshToken,
        Cookie.refreshToken.options
      ] as const,
    };
  }
}
