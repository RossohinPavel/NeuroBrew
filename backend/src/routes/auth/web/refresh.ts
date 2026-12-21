import * as contracts from "@shared/contracts";
import * as tables from "../../../database/index.js";
import { and, eq, gt, isNull } from "drizzle-orm";
import type { IncomingMessage, Server, ServerResponse } from "node:http";
import { refreshTokenCookieName, refreshTokenCookieOption } from "../../../service/auth/cookie.js";
import type { RouteOptions } from "fastify";
import type { SignPayloadType } from "@fastify/jwt";
import { toJsonSchema } from "@valibot/to-json-schema";


export const refreshRoute: RouteOptions<
  Server,
  IncomingMessage,
  ServerResponse,
  { Reply: contracts.WebTokenResponse }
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
      200: toJsonSchema(contracts.WebTokenResponseSchema, {
        typeMode: "output",
        errorMode: "throw",
      }),
      400: { $ref: "HttpError" },
      401: { $ref: "HttpError" },
      500: { $ref: "HttpError" },
    },
  },
  onRequest: (request) => request.refreshJwtVerify({ onlyCookie: true }),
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

    const accessToken = request.server.jwt.access.sign(
      { userId: session.userId },
      { jti },
    );

    return reply
      .code(200)
      .setCookie(refreshTokenCookieName, refreshToken, refreshTokenCookieOption)
      .send({
        accessToken,
        tokenType: "Bearer",
        expiresIn: 900,
      });
  },
};
