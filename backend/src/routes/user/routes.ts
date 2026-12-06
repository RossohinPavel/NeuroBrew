import * as contracts from "@shared/contracts";
import * as handlers from "./handlers.js";
import type { FastifyPluginAsync } from "fastify";
import { requireAccessToken } from "../../session/session.guard.js";
import { toJsonSchema } from "@valibot/to-json-schema";


export const userRoutes: FastifyPluginAsync = async (server) => {
  server.get("/account", {
    onRequest: requireAccessToken,
    schema: {
      operationId: "getAccount",
      summary: "Get account information",
      description: "Returns account information for the authenticated user.",
      tags: ["user"],
      security: [{ bearerAuth: [] }],
      response: {
        200: toJsonSchema(contracts.CurrentUserResponseSchema, {
          typeMode: "output",
          errorMode: "throw",
        }),
        400: { $ref: "HttpError" },
        401: { $ref: "HttpError" },
        500: { $ref: "HttpError" },
      },
    },
  }, handlers.getMe);
};
