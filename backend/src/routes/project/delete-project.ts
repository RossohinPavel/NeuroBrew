import * as contracts from "@shared/contracts";
import * as tables from "../../database/index.js";
import { and, eq } from "drizzle-orm";
import type { IncomingMessage, Server, ServerResponse } from "node:http";
import { requireAccessToken } from "../../service/auth/index.js";
import type { RouteOptions } from "fastify";
import { toJsonSchema } from "@valibot/to-json-schema";


export const deleteProjectRoute: RouteOptions<
  Server,
  IncomingMessage,
  ServerResponse,
  { Params: contracts.PostgresIdParams }
> = {
  method: "DELETE",
  url: "/:id",
  schema: {
    operationId: "deleteProject",
    summary: "Delete a project",
    description: "Deletes a project owned by the authenticated user.",
    tags: ["project"],
    security: [{ bearerAuth: [] }, { accessCookieAuth: [] }],
    params: toJsonSchema(contracts.PostgresIdParamsSchema, {
      typeMode: "input",
      errorMode: "throw",
    }),
    response: {
      204: { type: "null" },
      400: { $ref: "HttpError" },
      401: { $ref: "HttpError" },
      404: { $ref: "HttpError" },
      500: { $ref: "HttpError" },
    },
  },
  onRequest: requireAccessToken,
  // Удаляет проект текущего пользователя вместе с его файлами.
  handler: async (request, reply) => {
    const result = await request.server.drizzle
      .delete(tables.project)
      .where(and(
        eq(tables.project.userId, request.user.userId),
        eq(tables.project.id, request.params.id),
      ));

    if (result.count === 0) {
      throw request.server.httpErrors.notFound("Project not found");
    }

    return reply.code(204).send();
  },
};
