import * as contracts from "@shared/contracts";
import * as tables from "../../database/index.js";
import type { IncomingMessage, Server, ServerResponse } from "node:http";
import { eq } from "drizzle-orm";
import { requireAccessToken } from "../../service/auth/index.js";
import type { RouteOptions } from "fastify";
import { toJsonSchema } from "@valibot/to-json-schema";


export const getUserRoute: RouteOptions<
  Server,
  IncomingMessage,
  ServerResponse,
  { Reply: contracts.UserResponse }
> = {
  method: "GET",
  url: "/",
  schema: {
    operationId: "getUser",
    summary: "Get current user",
    description: "Returns the authenticated user.",
    tags: ["user"],
    security: [{ bearerAuth: [] }, { accessCookieAuth: [] }],
    response: {
      200: toJsonSchema(contracts.UserResponseSchema, {
        typeMode: "output",
        errorMode: "throw",
      }),
      401: { $ref: "HttpError" },
      500: { $ref: "HttpError" },
    },
  },
  onRequest: requireAccessToken,
  handler: async (request, reply) => {
    const { userId } = request.user;

    const [user] = await request.server.drizzle
      .select({
        id: tables.user.id,
        username: tables.user.username,
        avatar: tables.avatar.data,
      })
      .from(tables.user)
      .leftJoin(tables.avatar, eq(tables.avatar.userId, tables.user.id))
      .where(eq(tables.user.id, userId))
      .limit(1);

    if (!user) {
      throw request.server.httpErrors.unauthorized("Invalid access token");
    }

    return reply.code(200).send({
      id: user.id,
      username: user.username,
      avatar: user.avatar ? request.server.service.avatar.toDataUrl(user.avatar) : null,
    });
  },
};
