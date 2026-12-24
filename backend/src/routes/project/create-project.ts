import * as contracts from "@shared/contracts";
import * as tables from "../../database/index.js";
import type { IncomingMessage, Server, ServerResponse } from "node:http";
import { requireAccessToken } from "../../service/auth/index.js";
import type { RouteOptions } from "fastify";
import { toJsonSchema } from "@valibot/to-json-schema";


export const createProjectRoute: RouteOptions<
  Server,
  IncomingMessage,
  ServerResponse,
  { Body: contracts.CreateProjectRequest; Reply: contracts.ProjectResponse }
> = {
  method: "POST",
  url: "/",
  schema: {
    operationId: "createProject",
    summary: "Create a project",
    description: "Creates a project for the authenticated user.",
    tags: ["project"],
    security: [{ bearerAuth: [] }, { accessCookieAuth: [] }],
    body: toJsonSchema(contracts.CreateProjectRequestSchema, {
      typeMode: "input",
      errorMode: "throw",
    }),
    response: {
      201: toJsonSchema(contracts.ProjectResponseSchema, {
        typeMode: "output",
        errorMode: "throw",
      }),
      400: { $ref: "HttpError" },
      401: { $ref: "HttpError" },
      409: { $ref: "HttpError" },
      500: { $ref: "HttpError" },
    },
  },
  onRequest: requireAccessToken,
  handler: async (request, reply) => {
    const project = await request.server.drizzle.transaction(async (tx) => {
      const [project] = await tx
        .insert(tables.project)
        .values({
          userId: request.user.userId,
          name: request.body.name,
          description: request.body.description || null,
        })
        .onConflictDoNothing({ target: [tables.project.userId, tables.project.name] })
        .returning();

      if (!project) {
        throw request.server.httpErrors.conflict("Project name is already in use");
      }

      await tx
        .insert(tables.file)
        .values({
          projectId: project.id,
          type: "agentsmd",
          name: "AGENTS.md",
          content: `# ${project.name}`,
        });

      return project;
    });

    return reply.code(201).send({
      ...project,
      description: project.description ?? undefined,
      createdAt: project.createdAt.toISOString(),
      updatedAt: project.updatedAt.toISOString(),
    });
  },
};
