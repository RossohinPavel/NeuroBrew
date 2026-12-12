import * as contracts from "@shared/contracts";
import * as tables from "../../database/index.js";
import type { IncomingMessage, Server, ServerResponse } from "node:http";
import { eq } from "drizzle-orm";
import type { RouteOptions } from "fastify";
import { toJsonSchema } from "@valibot/to-json-schema";


export const lookupUserRoute: RouteOptions<
  Server,
  IncomingMessage,
  ServerResponse,
  { Querystring: contracts.LookupUserQuery; Reply: contracts.PublicUserResponse }
> = {
  method: "GET",
  url: "/lookup",
  schema: {
    operationId: "lookupUser",
    summary: "Look up a public user",
    description: "Looks up a public user by the username query parameter.",
    tags: ["users"],
    querystring: toJsonSchema(contracts.LookupUserQuerySchema, {
      typeMode: "input",
      errorMode: "throw",
    }),
    response: {
      200: toJsonSchema(contracts.PublicUserResponseSchema, {
        typeMode: "output",
        errorMode: "throw",
      }),
      400: { $ref: "HttpError" },
      404: { $ref: "HttpError" },
      500: { $ref: "HttpError" },
    },
  },
  // Находит пользователя по имени и возвращает его открытые данные.
  handler: async (request, reply) => {
    const { username } = request.query;

    const [user] = await request.server.drizzle
      .select()
      .from(tables.user)
      .where(eq(tables.user.username, username))
      .limit(1);

    if (!user) {
      throw request.server.httpErrors.notFound("User not found");
    }

    return reply.code(200).send({
      ...user,
      createdAt: user.createdAt.toISOString(),
    });
  },
};
