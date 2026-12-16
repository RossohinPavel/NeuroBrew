import type { IncomingMessage, Server, ServerResponse } from "node:http";
import { requireAccessToken } from "../../../plugins/jwt.js";
import type { RouteOptions } from "fastify";


export const putAvatarRoute: RouteOptions<
  Server,
  IncomingMessage,
  ServerResponse,
  { Body: string }
> = {
  method: "PUT",
  url: "/",
  schema: {
    operationId: "putAvatar",
    summary: "Update current user's avatar",
    description: "Accepts one PNG, JPEG or WebP image as the request body, up to 1 MiB.",
    tags: ["user"],
    security: [{ bearerAuth: [] }],
    body: {
      content: {
        "image/png": { schema: { type: "string", format: "binary" } },
        "image/jpeg": { schema: { type: "string", format: "binary" } },
        "image/webp": { schema: { type: "string", format: "binary" } },
      },
    },
    response: {
      401: { $ref: "HttpError" },
      413: { $ref: "HttpError" },
      415: { $ref: "HttpError" },
      501: { $ref: "HttpError" },
    },
  },
  onRequest: requireAccessToken,
  handler: async (request) => {
    throw request.server.httpErrors.notImplemented("Avatar upload is not implemented");
  },
};
