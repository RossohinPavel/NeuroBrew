import * as contracts from "@shared/contracts";
import * as tables from "../../database/index.js";
import type { IncomingMessage, Server, ServerResponse } from "node:http";
import type { RouteOptions } from "fastify";
import { revalidateFrontendCache } from "../../service/revalidate-frontend-cache.js";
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
  async handler(req, res) {
    const [entry] = await req.server.drizzle
      .insert(tables.changelog)
      .values({ title: req.body.title })
      .returning();

    if (!entry) {
      throw req.server.httpErrors.internalServerError("Failed to create changelog entry");
    }

    return res.code(201).send({
      ...entry,
      createdAt: entry.createdAt.toISOString(),
    });
  },
  async onResponse(_, res) {
    if (res.statusCode === 201) {
      await revalidateFrontendCache(["changelog"]);
    }
  },
};
