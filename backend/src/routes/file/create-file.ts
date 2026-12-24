import * as contracts from "@shared/contracts";
import * as tables from "../../database/index.js";
import { and, DrizzleQueryError, eq, sql } from "drizzle-orm";
import type { IncomingMessage, Server, ServerResponse } from "node:http";
import postgres from "postgres";
import { requireAccessToken } from "../../service/auth/index.js";
import type { RouteOptions } from "fastify";
import { toJsonSchema } from "@valibot/to-json-schema";


export const createFileRoute: RouteOptions<
  Server,
  IncomingMessage,
  ServerResponse,
  { Body: contracts.CreateFileRequest; Reply: contracts.FileResponse }
> = {
  method: "POST",
  url: "/",
  schema: {
    operationId: "createFile",
    summary: "Create a file",
    description: "Creates a file in a project owned by the authenticated user.",
    tags: ["file"],
    security: [{ bearerAuth: [] }, { accessCookieAuth: [] }],
    body: toJsonSchema(contracts.CreateFileRequestSchema, {
      typeMode: "input",
      errorMode: "throw",
    }),
    response: {
      201: toJsonSchema(contracts.FileResponseSchema, {
        typeMode: "output",
        errorMode: "throw",
      }),
      400: { $ref: "HttpError" },
      401: { $ref: "HttpError" },
      404: { $ref: "HttpError" },
      409: { $ref: "HttpError" },
      500: { $ref: "HttpError" },
    },
  },
  onRequest: requireAccessToken,
  // Создает файл в проекте текущего пользователя и закрепляет имя AGENTS.md за типом agentsmd.
  handler: async (request, reply) => {
    const { projectName, type, content } = request.body;
    const name = type === "agentsmd" ? "AGENTS.md" : request.body.name;

    try {
      const [file] = await request.server.drizzle
        .insert(tables.file)
        .select(request.server.drizzle
          .select({
            projectId: tables.project.id,
            type: sql<contracts.CreateFileRequest["type"]>`${type}`.as("type"),
            name: sql<string>`${name}`.as("name"),
            content: sql<string>`${content}`.as("content"),
          })
          .from(tables.project)
          .where(and(
            eq(tables.project.name, projectName),
            eq(tables.project.userId, request.user.userId),
          )))
        .returning();

      if (!file) {
        throw request.server.httpErrors.notFound("Project not found");
      }

      return reply.code(201).send({
        ...file,
        createdAt: file.createdAt.toISOString(),
        updatedAt: file.updatedAt.toISOString(),
      });
    } catch (error) {
      if (
        error instanceof DrizzleQueryError
        && error.cause instanceof postgres.PostgresError
        && error.cause.code === "23505"
      ) {
        throw request.server.httpErrors.conflict("File name is already in use");
      }

      throw error;
    }
  },
};
