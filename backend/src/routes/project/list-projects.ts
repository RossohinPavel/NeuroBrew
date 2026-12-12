import * as contracts from "@shared/contracts";
import * as tables from "../../database/index.js";
import type { IncomingMessage, Server, ServerResponse } from "node:http";
import { eq } from "drizzle-orm";
import type { RouteOptions } from "fastify";
import { toJsonSchema } from "@valibot/to-json-schema";


export const listProjectsRoute: RouteOptions<
  Server,
  IncomingMessage,
  ServerResponse,
  { Querystring: contracts.ListProjectsQuery; Reply: contracts.ListProjectsResponse }
> = {
  method: "GET",
  url: "/",
  schema: {
    operationId: "listProjects",
    summary: "List projects",
    description: "Lists projects by the username query parameter.",
    tags: ["project"],
    querystring: toJsonSchema(contracts.ListProjectsQuerySchema, {
      typeMode: "input",
      errorMode: "throw",
    }),
    response: {
      200: toJsonSchema(contracts.ListProjectsResponseSchema, {
        typeMode: "output",
        errorMode: "throw",
      }),
      400: { $ref: "HttpError" },
      500: { $ref: "HttpError" },
    },
  },
  // Возвращает список проектов пользователя по его имени.
  handler: async (request, reply) => {
    const { username } = request.query;

    const projects = await request.server.drizzle
      .select({ project: tables.project })
      .from(tables.project)
      .innerJoin(tables.user, eq(tables.user.id, tables.project.userId))
      .where(eq(tables.user.username, username));

    return reply.code(200).send(projects.map(({ project }) => ({
      ...project,
      description: project.description ?? undefined,
      createdAt: project.createdAt.toISOString(),
      updatedAt: project.updatedAt.toISOString(),
    })));
  },
};
