import * as tables from "../../../database/index.js";
import type { IncomingMessage, Server, ServerResponse } from "node:http";
import { eq } from "drizzle-orm";
import type { MultipartFile } from "@fastify/multipart";
import { requireAccessToken } from "../../../service/auth/index.js";
import type { RouteOptions } from "fastify";


export const putAvatarRoute: RouteOptions<
  Server,
  IncomingMessage,
  ServerResponse,
  { Body: { file: MultipartFile } }
> = {
  method: "PUT",
  url: "/",
  schema: {
    operationId: "putAvatar",
    summary: "Update current user's avatar",
    description: "Uploads one PNG, JPEG or WebP avatar via multipart (up to 1 MiB).",
    tags: ["user"],
    security: [{ bearerAuth: [] }, { accessCookieAuth: [] }],
    body: {
      content: {
        "multipart/form-data": {
          schema: {
            type: "object",
            properties: {
              file: { isFile: true },
            },
            required: ["file"],
            additionalProperties: false,
          },
        },
      },
    },
    response: {
      204: { type: "null" },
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
    if (!request.isMultipart()) {
      throw request.server.httpErrors.unsupportedMediaType("Expected multipart/form-data");
    }

    const file = request.body?.file;

    if (file?.type !== "file") {
      throw request.server.httpErrors.badRequest("Avatar file is required");
    }

    if (!["image/png", "image/jpeg", "image/webp"].includes(file.mimetype)) {
      throw request.server.httpErrors.unsupportedMediaType("Unsupported avatar format");
    }

    const input = await file.toBuffer();
    const data = await request.server.service.avatar.prepare(input);

    if (!data) {
      throw request.server.httpErrors.badRequest("Invalid avatar image");
    }

    const result = await request.server.drizzle
      .update(tables.avatar)
      .set({ data })
      .where(eq(tables.avatar.userId, request.user.userId));

    if (result.count === 0) {
      throw request.server.httpErrors.notFound("Avatar not found");
    }

    return reply.code(204).send();
  },
};
