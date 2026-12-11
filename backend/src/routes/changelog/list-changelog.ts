import * as contracts from "@shared/contracts";
import * as tables from "../../database/index.js";
import { redisKeys } from "../../config/redis.keys.js";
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
  async preHandler(request, reply) {
    const cachedEntries = await request.server.redis.get(redisKeys.changelog());

    if (cachedEntries !== null) {
      return reply.code(200).send(JSON.parse(cachedEntries) as contracts.ListChangelogResponse);
    }
  },
  // Возвращает записи истории изменений от новых к старым, сохраняя список в Redis.
  async handler(request, reply) {
    const entries = await request.server.drizzle
      .select()
      .from(tables.changelog)
      .orderBy(desc(tables.changelog.createdAt));

    const response = entries.map((entry) => ({
      ...entry,
      createdAt: entry.createdAt.toISOString(),
    }));

    await request.server.redis.set(redisKeys.changelog(), JSON.stringify(response));

    return reply.code(200).send(response);
  },
};
