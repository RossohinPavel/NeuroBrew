import * as tables from "../../../database/index.js";
import { and, eq } from "drizzle-orm";
import type { IncomingMessage, Server, ServerResponse } from "node:http";
import { Cookie } from "../../../service/auth/cookie.js";
import { requireAccessToken } from "../../../service/auth/index.js";
import type { RouteOptions } from "fastify";


export const logoutRoute: RouteOptions<
  Server,
  IncomingMessage,
  ServerResponse
> = {
  method: "POST",
  url: "/logout",
  schema: {
    operationId: "webLogout",
    summary: "Log out current session",
    description: "Revokes the current authentication session and clears its cookies.",
    tags: ["auth"],
    security: [{ accessCookieAuth: [] }],
    response: {
      204: { type: "null" },
      401: { $ref: "HttpError" },
      500: { $ref: "HttpError" },
    },
  },
  onRequest: requireAccessToken,
  handler: async (request, reply) => {
    const { sid, userId } = request.user;

    if (!sid) {
      throw request.server.httpErrors.unauthorized("Invalid access token");
    }

    await request.server.drizzle
      .update(tables.authSession)
      .set({ revokedAt: new Date() })
      .where(and(
        eq(tables.authSession.id, sid),
        eq(tables.authSession.userId, userId),
      ));

    return reply
      .code(204)
      .clearCookie(Cookie.accessToken.name, Cookie.accessToken.options)
      .clearCookie(Cookie.accessTokenExpiredAt.name, Cookie.accessTokenExpiredAt.options)
      .clearCookie(Cookie.refreshToken.name, Cookie.refreshToken.options)
      .send();
  },
};
