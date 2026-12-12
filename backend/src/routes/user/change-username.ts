import * as contracts from "@shared/contracts";
import * as tables from "../../database/index.js";
import { DrizzleQueryError, eq } from "drizzle-orm";
import type { IncomingMessage, Server, ServerResponse } from "node:http";
import postgres from "postgres";
import { requireAccessToken } from "../../session/session.guard.js";
import type { RouteOptions } from "fastify";
import { toJsonSchema } from "@valibot/to-json-schema";


export const changeUsernameRoute: RouteOptions<
  Server,
  IncomingMessage,
  ServerResponse,
  { Body: contracts.ChangeUsernameRequest; Reply: contracts.UserResponse }
> = {
  method: "PUT",
  url: "/username",
  schema: {
    operationId: "changeUsername",
    summary: "Change current user's username",
    description: "Changes the authenticated user's username.",
    tags: ["user"],
    security: [{ bearerAuth: [] }],
    body: toJsonSchema(contracts.ChangeUsernameRequestSchema, {
      typeMode: "input",
      errorMode: "throw",
    }),
    response: {
      200: toJsonSchema(contracts.UserResponseSchema, {
        typeMode: "output",
        errorMode: "throw",
      }),
      400: { $ref: "HttpError" },
      401: { $ref: "HttpError" },
      409: { $ref: "HttpError" },
      500: { $ref: "HttpError" },
    },
  },
  onRequest: requireAccessToken,
  handler: async (request, reply) => {
    try {
      const [user] = await request.server.drizzle
        .update(tables.user)
        .set(request.body)
        .where(eq(tables.user.id, request.user.userId))
        .returning();

      if (!user) {
        throw request.server.httpErrors.unauthorized("Invalid access token");
      }

      return reply.code(200).send({
        ...user,
        createdAt: user.createdAt.toISOString(),
      });
    } catch (error) {
      if (
        error instanceof DrizzleQueryError
        && error.cause instanceof postgres.PostgresError
        && error.cause.code === "23505"
      ) {
        throw request.server.httpErrors.conflict("Username is already in use");
      }

      throw error;
    }
  },
};
