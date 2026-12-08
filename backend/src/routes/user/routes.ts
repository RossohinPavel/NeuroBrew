import * as contracts from "@shared/contracts";
import * as handlers from "./handlers.js";
import type { FastifyPluginAsync } from "fastify";
import { requireAccessToken } from "../../session/session.guard.js";
import { toJsonSchema } from "@valibot/to-json-schema";


export const userRoutes: FastifyPluginAsync = async (server) => {
  server.get("/", {
    prefixTrailingSlash: "no-slash",
    onRequest: requireAccessToken,
    schema: {
      operationId: "getUser",
      summary: "Get current user",
      description: "Returns the authenticated user.",
      tags: ["user"],
      security: [{ bearerAuth: [] }],
      response: {
        200: toJsonSchema(contracts.UserResponseSchema, {
          typeMode: "output",
          errorMode: "throw",
        }),
        401: { $ref: "HttpError" },
        500: { $ref: "HttpError" },
      },
    },
  }, handlers.getUser);

  // server.put("/email", { onRequest: requireAccessToken }, handlers.changeEmail);
  // server.put("/username", { onRequest: requireAccessToken }, handlers.changeUsername);
  // server.put("/password", { onRequest: requireAccessToken }, handlers.changePassword);

  server.get("/profile", {
    onRequest: requireAccessToken,
    schema: {
      operationId: "getProfile",
      summary: "Get current user's profile",
      description: "Returns the profile of the authenticated user.",
      tags: ["user"],
      security: [{ bearerAuth: [] }],
      response: {
        200: toJsonSchema(contracts.ProfileResponseSchema, {
          typeMode: "output",
          errorMode: "throw",
        }),
        401: { $ref: "HttpError" },
        404: { $ref: "HttpError" },
        500: { $ref: "HttpError" },
      },
    },
  }, handlers.getProfile);
};
