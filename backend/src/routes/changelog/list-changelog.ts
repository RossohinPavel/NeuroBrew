import * as contracts from "@shared/contracts";
import * as tables from "../../database/index.js";
import type { IncomingMessage, Server, ServerResponse } from "node:http";
import { desc } from "drizzle-orm";
import type { RouteOptions } from "fastify";
import { toJsonSchema } from "@valibot/to-json-schema";


export const listChangelogRoute: RouteOptions<
  Server,
  IncomingMessage,
  ServerResponse,
  { Reply: contracts.ListChangelogResponse }
> = {
  method: "GET",
  url: "/",
  schema: {
    operationId: "listChangelog",
    summary: "List changelog entries",
    description: "Returns the application changelog.",
    tags: ["metadata"],
    response: {
      200: toJsonSchema(contracts.ListChangelogResponseSchema, {
        typeMode: "output",
        errorMode: "throw",
      }),
      500: { $ref: "HttpError" },
    },
  },
  // Отвечает сохранённым списком, если он есть в Redis.
  preHandler: async (request, reply) => {
    const cachedEntries = await request.server.appRedis.getChangelog();

    if (cachedEntries !== null) {
      return reply.code(200).send(cachedEntries);
    }
  },
  // Возвращает записи истории изменений от новых к старым, сохраняя список в Redis.
  handler: async (request, reply) => {
    const entries = await request.server.drizzle
      .select()
      .from(tables.changelog)
      .orderBy(desc(tables.changelog.createdAt));

    const response = entries.map((entry) => ({
      ...entry,
      createdAt: entry.createdAt.toISOString(),
    }));

    void request.server.appRedis.setChangelog(response);

    return reply.code(200).send(response);
  },
};
