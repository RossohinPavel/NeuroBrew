import * as tables from "../../../database/index.js";
import type { IncomingMessage, Server, ServerResponse } from "node:http";
import { eq } from "drizzle-orm";
import { requireAccessToken } from "../../../plugins/jwt.js";
import type { RouteOptions } from "fastify";
import sharp from "sharp";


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
    description: "Uploads one PNG, JPEG or WebP avatar via multipart (up to 1 MiB).",
    tags: ["user"],
    security: [{ bearerAuth: [] }],
    body: {
      content: {
        "multipart/form-data": {
          schema: {
            type: ["object", "null"],
            additionalProperties: { type: "string", format: "binary" },
            maxProperties: 1,
          },
        },
      },
    },
    response: {
      204: { type: "null" },
      400: { $ref: "HttpError" },
      401: { $ref: "HttpError" },
      404: { $ref: "HttpError" },
      406: { $ref: "HttpError" },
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
    let data: Buffer;

    try {
      data = await sharp(input)
        .autoOrient()
        .resize(256, 256, { fit: "cover" })
        .webp({ quality: 80 })
        .toBuffer();
    } catch {
      throw request.server.httpErrors.badRequest("Invalid avatar image");
    }

    const [avatar] = await request.server.drizzle
      .update(tables.avatar)
      .set({ data })
      .where(eq(tables.avatar.userId, request.user.userId))
      .returning({ userId: tables.avatar.userId });

    if (!avatar) {
      throw request.server.httpErrors.notFound("Avatar not found");
    }

    return reply.code(204).send();
  },
};
