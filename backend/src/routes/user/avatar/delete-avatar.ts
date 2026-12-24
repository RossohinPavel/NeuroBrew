import * as tables from "../../../database/index.js";
import type { IncomingMessage, Server, ServerResponse } from "node:http";
import { eq } from "drizzle-orm";
import { requireAccessToken } from "../../../service/auth/index.js";
import type { RouteOptions } from "fastify";


export const deleteAvatarRoute: RouteOptions<
  Server,
  IncomingMessage,
  ServerResponse
> = {
  method: "DELETE",
  url: "/",
  schema: {
    operationId: "deleteAvatar",
    summary: "Delete current user's avatar",
    description: "Clears the avatar image for the authenticated user.",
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
  handler: async (request, reply) => {
    const result = await request.server.drizzle
      .update(tables.avatar)
      .set({ data: null })
      .where(eq(tables.avatar.userId, request.user.userId));

    if (result.count === 0) {
      throw request.server.httpErrors.notFound("Avatar not found");
    }

    return reply.code(204).send();
  },
};
