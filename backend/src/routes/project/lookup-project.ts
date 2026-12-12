import * as contracts from "@shared/contracts";
import * as tables from "../../database/index.js";
import { and, eq } from "drizzle-orm";
import type { IncomingMessage, Server, ServerResponse } from "node:http";
import type { RouteOptions } from "fastify";
import { toJsonSchema } from "@valibot/to-json-schema";


export const lookupProjectRoute: RouteOptions<
  Server,
  IncomingMessage,
  ServerResponse,
  { Querystring: contracts.LookupProjectQuery; Reply: contracts.ProjectResponse }
> = {
  method: "GET",
  url: "/lookup",
  schema: {
    operationId: "lookupProject",
    summary: "Look up a project",
    description: "Looks up a project by the username and project name query parameters.",
    tags: ["project"],
    querystring: toJsonSchema(contracts.LookupProjectQuerySchema, {
      typeMode: "input",
      errorMode: "throw",
    }),
    response: {
      200: toJsonSchema(contracts.ProjectResponseSchema, {
        typeMode: "output",
        errorMode: "throw",
      }),
      400: { $ref: "HttpError" },
      404: { $ref: "HttpError" },
      500: { $ref: "HttpError" },
    },
  },
  handler: async (request, reply) => {
    const { username, name } = request.query;

    const [result] = await request.server.drizzle
      .select({ project: tables.project })
      .from(tables.project)
      .innerJoin(tables.user, and(
        eq(tables.project.userId, tables.user.id),
        eq(tables.user.username, username),
      ))
      .where(eq(tables.project.name, name))
      .limit(1);

    if (!result) {
      throw request.server.httpErrors.notFound("Project not found");
    }

    return reply.code(200).send({
      ...result.project,
      description: result.project.description ?? undefined,
      createdAt: result.project.createdAt.toISOString(),
      updatedAt: result.project.updatedAt.toISOString(),
    });
  },
};
