import * as contracts from "@shared/contracts";
import * as tables from "../../../database/index.js";
import type { IncomingMessage, Server, ServerResponse } from "node:http";
import { eq } from "drizzle-orm";
import { requireAccessToken } from "../../../service/auth/index.js";
import type { RouteOptions } from "fastify";
import { toJsonSchema } from "@valibot/to-json-schema";


export const getProfileRoute: RouteOptions<
  Server,
  IncomingMessage,
  ServerResponse,
  { Reply: contracts.ProfileResponse }
> = {
  method: "GET",
  url: "/",
  schema: {
    operationId: "getProfile",
    summary: "Get current user's profile",
    description: "Returns the profile of the authenticated user.",
    tags: ["user"],
    security: [{ bearerAuth: [] }, { accessCookieAuth: [] }],
    response: {
      200: toJsonSchema(contracts.ProfileResponseSchema, {
        typeMode: "output",
        errorMode: "throw",
      }),
      401: { $ref: "HttpError" },
      404: { $ref: "HttpError" },
      500: { $ref: "HttpError" },
    },
  },
  onRequest: requireAccessToken,
  // Возвращает профиль пользователя, определённого токеном доступа.
  handler: async (request, reply) => {
    const { userId } = request.user;

    const [profile] = await request.server.drizzle
      .select()
      .from(tables.profile)
      .where(eq(tables.profile.userId, userId))
      .limit(1);

    if (!profile) {
      throw request.server.httpErrors.notFound("Profile not found");
    }

    return reply.code(200).send(profile);
  },
};
