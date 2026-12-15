import * as tables from "../../database/index.js";
import { and, eq } from "drizzle-orm";
import type { IncomingMessage, Server, ServerResponse } from "node:http";
import { requireAccessToken } from "../../session/session.guard.js";
import type { RouteOptions } from "fastify";


export const logoutRoute: RouteOptions<
  Server,
  IncomingMessage,
  ServerResponse
> = {
  method: "POST",
  url: "/logout",
  schema: {
    operationId: "logout",
    summary: "Log out current session",
    description: "Revokes the current authentication session.",
    tags: ["auth"],
    security: [{ bearerAuth: [] }],
    response: {
      204: { type: "null" },
      401: { $ref: "HttpError" },
      500: { $ref: "HttpError" },
    },
  },
  onRequest: requireAccessToken,
  handler: async (request, reply) => {
    const { jti, userId } = request.user;

    if (!jti) {
      throw request.server.httpErrors.unauthorized("Invalid access token");
    }

    await request.server.drizzle
      .update(tables.authSession)
      .set({ revokedAt: new Date() })
      .where(and(
        eq(tables.authSession.id, jti),
        eq(tables.authSession.userId, userId),
      ));

    return reply.code(204).send();
  },
};
