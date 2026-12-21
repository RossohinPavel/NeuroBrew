import * as tables from "../../database/index.js";
import { refreshTokenCookieName, refreshTokenCookieOption } from "./cookie.js";
import type { TokenResponse, WebTokenResponse } from "@shared/contracts";
import type { CookieSerializeOptions } from "@fastify/cookie";
import { FastifyClassPlugin } from "../class-plugin.js";
import type { FastifyInstance } from "fastify";
import { randomUUID } from "node:crypto";
import type { SignPayloadType } from "@fastify/jwt";


export class Auth extends FastifyClassPlugin<Pick<FastifyInstance, "drizzle" | "jwt">> {
  async createSession(userId: number): Promise<TokenResponse> {
    const sessionId = randomUUID();
    const accessToken = this.server.jwt.access.sign(
      { userId },
      { jti: sessionId },
    );
    const refreshTokenPayload: SignPayloadType = { userId };
    const refreshToken = this.server.jwt.refresh.sign(refreshTokenPayload, {
      jti: sessionId,
      mutatePayload: true,
    });

    if (refreshTokenPayload.iat === undefined || refreshTokenPayload.exp === undefined) {
      throw new Error("Refresh token timestamps are missing");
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
      tokenType: "Bearer",
      expiresIn: 900,
    };
  }

  async createWebSession(userId: number): Promise<{
    webToken: WebTokenResponse;
    refreshCookie: [name: string, value: string, options: CookieSerializeOptions];
  }> {
    const { refreshToken, ...webToken } = await this.createSession(userId);

    return {
      webToken,
      refreshCookie: [refreshTokenCookieName, refreshToken, refreshTokenCookieOption],
    };
  }
}
