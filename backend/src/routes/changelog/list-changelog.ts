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
  // Возвращает записи истории изменений от новых к старым.
  async handler(req, res) {
    const entries = await req.server.drizzle
      .select()
      .from(tables.changelog)
      .orderBy(desc(tables.changelog.createdAt));

    return res.code(200).send(entries.map((entry) => ({
      ...entry,
      createdAt: entry.createdAt.toISOString(),
    })));
  },
};
