import * as contracts from "@shared/contracts";
import * as tables from "../../database/index.js";
import { and, eq } from "drizzle-orm";
import type { IncomingMessage, Server, ServerResponse } from "node:http";
import type { RouteOptions } from "fastify";
import { toJsonSchema } from "@valibot/to-json-schema";


export const listFilesRoute: RouteOptions<
  Server,
  IncomingMessage,
  ServerResponse,
  { Querystring: contracts.ListFilesQuery; Reply: contracts.ListFilesResponse }
> = {
  method: "GET",
  url: "/",
  schema: {
    operationId: "listFiles",
    summary: "List files",
    description: "Lists files in a project by username and project name query parameters.",
    tags: ["file"],
    querystring: toJsonSchema(contracts.ListFilesQuerySchema, {
      typeMode: "input",
      errorMode: "throw",
    }),
    response: {
      200: toJsonSchema(contracts.ListFilesResponseSchema, {
        typeMode: "output",
        errorMode: "throw",
      }),
      400: { $ref: "HttpError" },
      500: { $ref: "HttpError" },
    },
  },
  // Возвращает файлы проекта по имени владельца и названию проекта.
  handler: async (request, reply) => {
    const { username, projectName } = request.query;

    const files = await request.server.drizzle
      .select({ file: tables.file })
      .from(tables.file)
      .innerJoin(tables.project, eq(tables.file.projectId, tables.project.id))
      .innerJoin(tables.user, eq(tables.project.userId, tables.user.id))
      .where(and(
        eq(tables.user.username, username),
        eq(tables.project.name, projectName),
      ));

    return reply.code(200).send(files.map(({ file }) => ({
      ...file,
      createdAt: file.createdAt.toISOString(),
      updatedAt: file.updatedAt.toISOString(),
    })));
  },
};
