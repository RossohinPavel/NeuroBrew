import * as contracts from "@shared/contracts";
import * as tables from "../../database/index.js";
import { and, eq } from "drizzle-orm";
import type { IncomingMessage, Server, ServerResponse } from "node:http";
import type { RouteOptions } from "fastify";
import { toJsonSchema } from "@valibot/to-json-schema";


export const lookupFileRoute: RouteOptions<
  Server,
  IncomingMessage,
  ServerResponse,
  { Querystring: contracts.LookupFileQuery; Reply: contracts.FileResponse }
> = {
  method: "GET",
  url: "/lookup",
  schema: {
    operationId: "lookupFile",
    summary: "Look up a file",
    description: "Looks up a file by username, project name and file name query parameters.",
    tags: ["file"],
    querystring: toJsonSchema(contracts.LookupFileQuerySchema, {
      typeMode: "input",
      errorMode: "throw",
    }),
    response: {
      200: toJsonSchema(contracts.FileResponseSchema, {
        typeMode: "output",
        errorMode: "throw",
      }),
      400: { $ref: "HttpError" },
      404: { $ref: "HttpError" },
      500: { $ref: "HttpError" },
    },
  },
  // Возвращает файл по имени владельца, названию проекта и имени файла.
  handler: async (request, reply) => {
    const { username, projectName, name } = request.query;

    const [result] = await request.server.drizzle
      .select({ file: tables.file })
      .from(tables.file)
      .innerJoin(tables.project, eq(tables.file.projectId, tables.project.id))
      .innerJoin(tables.user, eq(tables.project.userId, tables.user.id))
      .where(and(
        eq(tables.user.username, username),
        eq(tables.project.name, projectName),
        eq(tables.file.name, name),
      ))
      .limit(1);

    if (!result) {
      throw request.server.httpErrors.notFound("File not found");
    }

    return reply.code(200).send({
      ...result.file,
      createdAt: result.file.createdAt.toISOString(),
      updatedAt: result.file.updatedAt.toISOString(),
    });
  },
};
