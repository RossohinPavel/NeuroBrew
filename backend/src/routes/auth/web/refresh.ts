import * as tables from "../../../database/index.js";
import { and, eq, gt, isNull } from "drizzle-orm";
import type { IncomingMessage, Server, ServerResponse } from "node:http";
import { Cookie } from "../../../service/auth/cookie.js";
import { requireRefreshToken } from "../../../service/auth/index.js";
import type { RouteOptions } from "fastify";
import type { SignPayloadType } from "@fastify/jwt";


export const refreshRoute: RouteOptions<
  Server,
  IncomingMessage,
  ServerResponse
> = {
  method: "POST",
  url: "/refresh",
  schema: {
    operationId: "webRefresh",
    summary: "Refresh authentication",
    description: "Renews authentication for the current session.",
    tags: ["auth"],
    security: [{ refreshCookieAuth: [] }],
    response: {
      204: { type: "null" },
      400: { $ref: "HttpError" },
      401: { $ref: "HttpError" },
      500: { $ref: "HttpError" },
    },
  },
  onRequest: requireRefreshToken,
  // Продлевает действующую сессию и перевыпускает её токены.
  handler: async (request, reply) => {
    const { userId, jti } = request.user;

    if (!jti) {
      throw request.server.httpErrors.unauthorized("Invalid refresh token");
    }

    const refreshTokenPayload: SignPayloadType = { userId };
    const refreshToken = request.server.jwt.refresh.sign(refreshTokenPayload, {
      jti,
      mutatePayload: true,
    });

    if (refreshTokenPayload.iat === undefined || refreshTokenPayload.exp === undefined) {
      throw new Error("Refresh token timestamps are missing");
    }

    const [session] = await request.server.drizzle
      .update(tables.authSession)
      .set({ expiresAt: new Date(refreshTokenPayload.exp * 1000) })
      .where(and(
        eq(tables.authSession.id, jti),
        eq(tables.authSession.userId, userId),
        isNull(tables.authSession.revokedAt),
        gt(tables.authSession.expiresAt, new Date()),
      ))
      .returning({ userId: tables.authSession.userId });

    if (!session) {
      throw request.server.httpErrors.unauthorized("Invalid refresh token");
    }

    const accessTokenPayload: SignPayloadType = { userId: session.userId };
    const accessToken = request.server.jwt.access.sign(accessTokenPayload, {
      jti,
      mutatePayload: true,
    });

    if (accessTokenPayload.exp === undefined) {
      throw new Error("Access token expiration timestamp is missing");
    }

    return reply
      .code(204)
      .setCookie(Cookie.accessToken.name, accessToken, Cookie.accessToken.options)
      .setCookie(
        Cookie.accessTokenExpiredAt.name,
        String(accessTokenPayload.exp),
        Cookie.accessTokenExpiredAt.options,
      )
      .setCookie(Cookie.refreshToken.name, refreshToken, Cookie.refreshToken.options)
      .send();
  },
};
