import * as contracts from "@shared/contracts";
import * as tables from "../../../database/index.js";
import { and, eq, gt, isNull } from "drizzle-orm";
import { createHash, randomBytes } from "node:crypto";
import type { IncomingMessage, Server, ServerResponse } from "node:http";
import { Cookie } from "../../../service/auth/cookie.js";
import type { RouteOptions } from "fastify";
import type { SignPayloadType } from "@fastify/jwt";
import { toJsonSchema } from "@valibot/to-json-schema";


export const refreshRoute: RouteOptions<
  Server,
  IncomingMessage,
  ServerResponse,
  { Querystring: contracts.WebRefreshQuery }
> = {
  method: "GET",
  url: "/refresh",
  exposeHeadRoute: false,
  schema: {
    operationId: "webRefresh",
    summary: "Refresh authentication",
    description: "Renews the session and optionally redirects to the internal path in redirectTo.",
    tags: ["auth"],
    security: [{ refreshCookieAuth: [] }],
    querystring: toJsonSchema(contracts.WebRefreshQuerySchema, {
      typeMode: "input",
      errorMode: "throw",
    }),
    response: {
      204: { type: "null" },
      303: { type: "null" },
      400: { $ref: "HttpError" },
      401: { $ref: "HttpError" },
      500: { $ref: "HttpError" },
    },
  },
  // Продлевает действующую сессию и перевыпускает её токены.
  handler: async (request, reply) => {
    reply.header("Cache-Control", "no-store");

    const currentRefreshToken = request.cookies[Cookie.refreshToken.name];
    if (!currentRefreshToken) {
      throw request.server.httpErrors.unauthorized("Invalid refresh token");
    }

    const currentRefreshTokenHash = createHash("sha256").update(currentRefreshToken).digest("hex");

    const refreshToken = randomBytes(32).toString("base64url");
    const refreshTokenHash = createHash("sha256").update(refreshToken).digest("hex");

    const now = new Date();
    const [session] = await request.server.drizzle
      .update(tables.authSession)
      .set({
        refreshTokenHash,
        expiresAt: new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000),
      })
      .where(and(
        isNull(tables.authSession.revokedAt),
        gt(tables.authSession.expiresAt, now),
        eq(tables.authSession.refreshTokenHash, currentRefreshTokenHash),
      ))
      .returning({
        userId: tables.authSession.userId,
        id: tables.authSession.id,
      });

    if (!session) {
      return reply
        .clearCookie(Cookie.accessToken.name, Cookie.accessToken.options)
        .clearCookie(Cookie.accessTokenExpiredAt.name, Cookie.accessTokenExpiredAt.options)
        .clearCookie(Cookie.refreshToken.name, Cookie.refreshToken.options)
        .unauthorized("Invalid refresh token");
    }

    const accessTokenPayload: SignPayloadType = { userId: session.userId, sid: session.id };
    const accessToken = request.server.jwt.access.sign(accessTokenPayload, {
      mutatePayload: true,
    });

    if (accessTokenPayload.exp === undefined) {
      throw new Error("Access token expiration timestamp is missing");
    }

    reply
      .setCookie(Cookie.accessToken.name, accessToken, Cookie.accessToken.options)
      .setCookie(
        Cookie.accessTokenExpiredAt.name,
        String(accessTokenPayload.exp),
        Cookie.accessTokenExpiredAt.options,
      )
      .setCookie(Cookie.refreshToken.name, refreshToken, Cookie.refreshToken.options);

    const { redirectTo } = request.query;
    if (redirectTo !== undefined) {
      // Кодируем пробелы и Unicode для Location, сохраняя уже закодированные части пути.
      const location = redirectTo.replace(/[^\x21-\x7E]+/gu, encodeURI);
      return reply.redirect(location, 303);
    }

    return reply.code(204).send();
  },
};
