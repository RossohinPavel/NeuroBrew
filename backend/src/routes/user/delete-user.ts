import * as tables from "../../database/index.js";
import type { IncomingMessage, Server, ServerResponse } from "node:http";
import { eq } from "drizzle-orm";
import { requireAccessToken } from "../../service/auth/index.js";
import type { RouteOptions } from "fastify";


export const deleteUserRoute: RouteOptions<
  Server,
  IncomingMessage,
  ServerResponse
> = {
  method: "DELETE",
  url: "/",
  schema: {
    operationId: "deleteUser",
    summary: "Delete current user",
    description: "Deletes the authenticated user.",
    tags: ["user"],
    security: [{ bearerAuth: [] }, { accessCookieAuth: [] }],
    response: {
      204: { type: "null" },
      401: { $ref: "HttpError" },
      404: { $ref: "HttpError" },
      500: { $ref: "HttpError" },
    },
  },
  onRequest: requireAccessToken,
  // Удаляет текущего пользователя и связанные с ним данные по каскаду.
  handler: async (request, reply) => {
    const result = await request.server.drizzle
      .delete(tables.user)
      .where(eq(tables.user.id, request.user.userId));

    if (result.count === 0) {
      throw request.server.httpErrors.notFound("User not found");
    }

    return reply.code(204).send();
  },
};
