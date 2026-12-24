import * as contracts from "@shared/contracts";
import * as tables from "../../../database/index.js";
import type { IncomingMessage, Server, ServerResponse } from "node:http";
import { eq } from "drizzle-orm";
import { requireAccessToken } from "../../../service/auth/index.js";
import type { RouteOptions } from "fastify";
import { toJsonSchema } from "@valibot/to-json-schema";


export const patchProfileRoute: RouteOptions<
  Server,
  IncomingMessage,
  ServerResponse,
  { Body: contracts.PatchProfileRequest; Reply: contracts.ProfileResponse }
> = {
  method: "PATCH",
  url: "/",
  schema: {
    operationId: "patchProfile",
    summary: "Update current user's profile",
    description: "Updates the profile of the authenticated user.",
    tags: ["user"],
    security: [{ bearerAuth: [] }, { accessCookieAuth: [] }],
    body: toJsonSchema(contracts.PatchProfileRequestSchema, {
      typeMode: "input",
      errorMode: "throw",
    }),
    response: {
      200: toJsonSchema(contracts.ProfileResponseSchema, {
        typeMode: "output",
        errorMode: "throw",
      }),
      400: { $ref: "HttpError" },
      401: { $ref: "HttpError" },
      404: { $ref: "HttpError" },
      500: { $ref: "HttpError" },
    },
  },
  onRequest: requireAccessToken,
  // Обновляет переданные поля профиля текущего пользователя.
  handler: async (request, reply) => {
    const { userId } = request.user;
    const updates = cleanProfileInput(request.body);

    const [profile] = await request.server.drizzle
      .update(tables.profile)
      .set(updates)
      .where(eq(tables.profile.userId, userId))
      .returning();

    if (!profile) {
      throw request.server.httpErrors.notFound("Profile not found");
    }

    return reply.code(200).send(profile);
  },
};


// Очищает переданные поля профиля, не добавляя отсутствующие поля.
const cleanProfileInput = (input: contracts.PatchProfileRequest) => {
  const output = { ...input };

  if (typeof output.name === "string") {
    output.name = output.name.trim() || null;
  }

  if (typeof output.bio === "string") {
    output.bio = output.bio.trim() || null;
  }

  if (typeof output.location === "string") {
    output.location = output.location.trim() || null;
  }

  return output;
};
