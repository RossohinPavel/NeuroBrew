import * as contracts from "@shared/contracts";
import * as handlers from "./handlers.js";
import type { FastifyPluginAsync } from "fastify";
import { toJsonSchema } from "@valibot/to-json-schema";


export const usersRoutes: FastifyPluginAsync = async (server) => {
  server.get("/lookup", {
    schema: {
      operationId: "lookupUser",
      summary: "Look up a public user",
      description: "Looks up a public user by the username query parameter.",
      tags: ["users"],
      querystring: toJsonSchema(
        contracts.LookupUserQuerySchema,
        { typeMode: "input", errorMode: "throw" },
      ),
      response: {
        200: toJsonSchema(
          contracts.PublicUserResponseSchema,
          { typeMode: "output", errorMode: "throw" },
        ),
        400: { $ref: "HttpError" },
        404: { $ref: "HttpError" },
        500: { $ref: "HttpError" },
      },
    },
  }, handlers.getUser);
};
