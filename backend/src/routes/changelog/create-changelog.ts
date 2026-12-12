import * as contracts from "@shared/contracts";
import * as tables from "../../database/index.js";
import type { IncomingMessage, Server, ServerResponse } from "node:http";
import type { RouteOptions } from "fastify";
import { toJsonSchema } from "@valibot/to-json-schema";


export const createChangelogRoute: RouteOptions<
  Server,
  IncomingMessage,
  ServerResponse,
  { Body: contracts.CreateChangelogRequest; Reply: contracts.CreateChangelogResponse }
> = {
  method: "POST",
  url: "/",
  schema: {
    operationId: "createChangelog",
    summary: "Create a changelog entry",
    description: "Creates an application changelog entry.",
    tags: ["metadata"],
    body: toJsonSchema(
      contracts.CreateChangelogRequestSchema,
      { typeMode: "input", errorMode: "throw" },
    ),
    response: {
      201: toJsonSchema(
        contracts.CreateChangelogResponseSchema,
        { typeMode: "output", errorMode: "throw" },
      ),
      400: { $ref: "HttpError" },
      500: { $ref: "HttpError" },
    },
  },
  // Сохраняет новую запись истории изменений.
  handler: async (request, reply) => {
    const [entry] = await request.server.drizzle
      .insert(tables.changelog)
      .values({ title: request.body.title })
      .returning();

    if (!entry) {
      throw request.server.httpErrors.internalServerError("Failed to create changelog entry");
    }

    void request.server.appRedis.delChangelog();

    return reply.code(201).send({
      ...entry,
      createdAt: entry.createdAt.toISOString(),
    });
  },
};
