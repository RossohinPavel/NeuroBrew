import * as tables from "../../database/index.js";
import { createHash, randomBytes, randomUUID } from "node:crypto";
import { Cookie } from "./cookie.js";
import { FastifyClassPlugin } from "../class-plugin.js";
import type { FastifyInstance } from "fastify";
import type { SignPayloadType } from "@fastify/jwt";


export class Auth extends FastifyClassPlugin<Pick<FastifyInstance, "drizzle" | "jwt">> {
  async createSession(userId: number) {
    const sessionId = randomUUID();

    const accessTokenPayload: SignPayloadType = { userId, sid: sessionId };
    const accessToken = this.server.jwt.access.sign(accessTokenPayload, {
      mutatePayload: true,
    });
    if (accessTokenPayload.iat === undefined || accessTokenPayload.exp === undefined) {
      throw new Error("Access token timestamps are missing");
    }

    const refreshToken = randomBytes(32).toString("base64url");
    const refreshTokenHash = createHash("sha256").update(refreshToken).digest("hex");

    await this.server.drizzle
      .insert(tables.authSession)
      .values({
        id: sessionId,
        userId,
        refreshTokenHash,
        createdAt: new Date(accessTokenPayload.iat * 1000),
        // Сессия выдаётся на 30 дней.
        expiresAt: new Date((accessTokenPayload.iat + 30 * 24 * 60 * 60) * 1000),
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

    return {
      accessCookie: [
        Cookie.accessToken.name, 
        session.accessToken,
        Cookie.accessToken.options,
      ] as const,
      accessExpiredAtCookie: [
        Cookie.accessTokenExpiredAt.name,
        String(session.expiresAt.getTime() / 1000),
        Cookie.accessTokenExpiredAt.options,
      ] as const,
      refreshCookie: [
        Cookie.refreshToken.name, 
        session.refreshToken,
        Cookie.refreshToken.options,
      ] as const,
    };
  }
}
