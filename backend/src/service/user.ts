import * as tables from "../database/index.js";
import { FastifyClassPlugin } from "./class-plugin.js";
import type { FastifyInstance } from "fastify";
import { randomUUID } from "node:crypto";
import type { SignPayloadType } from "@fastify/jwt";


export class User extends FastifyClassPlugin<Pick<FastifyInstance, "drizzle" | "jwt">> {
  async createSession(userId: number) {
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
      tokenType: "Bearer" as const,
      expiresIn: 900,
    };
  }
}
