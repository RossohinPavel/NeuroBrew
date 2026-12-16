import * as tables from "../../../database/index.js";
import { avatarToDataUrl, prepareAvatar } from "../../../services/avatar.js";
import type { IncomingMessage, Server, ServerResponse } from "node:http";
import { eq } from "drizzle-orm";
import { requireAccessToken } from "../../../plugins/jwt.js";
import type { RouteOptions } from "fastify";


export const putAvatarRoute: RouteOptions<
  Server,
  IncomingMessage,
  ServerResponse
> = {
  method: "PUT",
  url: "/",
  schema: {
    operationId: "putAvatar",
    summary: "Update current user's avatar",
    // oxlint-disable-next-line @stylistic/max-len -- Keep the API description in one line.
    description: "Uploads one PNG, JPEG or WebP avatar via multipart (up to 1 MiB) and returns the stored WebP image as a Data URL.",
    tags: ["user"],
    security: [{ bearerAuth: [] }],
    body: {
      content: {
        "multipart/form-data": {
          schema: {
            type: "object",
            additionalProperties: { type: "string", format: "binary" },
            minProperties: 1,
            maxProperties: 1,
          },
        },
      },
    },
    response: {
      200: {
        type: "string",
        format: "uri",
        description: "Stored avatar as a WebP Data URL, ready for an image src.",
      },
      400: { $ref: "HttpError" },
      401: { $ref: "HttpError" },
      404: { $ref: "HttpError" },
      413: { $ref: "HttpError" },
      415: { $ref: "HttpError" },
      500: { $ref: "HttpError" },
    },
  },
  onRequest: requireAccessToken,
  handler: async (request, reply) => {
    const file = await request.file();

    if (!file) {
      throw request.server.httpErrors.badRequest("Avatar file is required");
    }

    if (!["image/png", "image/jpeg", "image/webp"].includes(file.mimetype)) {
      throw request.server.httpErrors.unsupportedMediaType("Unsupported avatar format");
    }

    const input = await file.toBuffer();
    const data = await prepareAvatar(input);

    if (!data) {
      throw request.server.httpErrors.badRequest("Invalid avatar image");
    }

    const [avatar] = await request.server.drizzle
      .update(tables.avatar)
      .set({ data })
      .where(eq(tables.avatar.userId, request.user.userId))
      .returning({ data: tables.avatar.data });

    if (!avatar?.data) {
      throw request.server.httpErrors.notFound("Avatar not found");
    }

    return reply.code(200).send(avatarToDataUrl(avatar.data));
  },
};
