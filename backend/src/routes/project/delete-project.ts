import * as contracts from "@shared/contracts";
import * as tables from "../../database/index.js";
import { and, eq } from "drizzle-orm";
import type { IncomingMessage, Server, ServerResponse } from "node:http";
import { requireAccessToken } from "../../session/session.guard.js";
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
    security: [{ bearerAuth: [] }],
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
  async handler(req, res) {
    const result = await req.server.drizzle
      .delete(tables.project)
      .where(and(
        eq(tables.project.userId, req.user.userId),
        eq(tables.project.id, req.params.id),
      ));

    if (result.count === 0) {
      throw req.server.httpErrors.notFound("Project not found");
    }

    return res.code(204).send();
  },
};
