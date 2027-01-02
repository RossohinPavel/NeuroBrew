import * as contracts from "@shared/contracts";
import * as tables from "../../database/index.js";
import type { IncomingMessage, Server, ServerResponse } from "node:http";
import { eq } from "drizzle-orm";
import type { RouteOptions } from "fastify";
import { toJsonSchema } from "@valibot/to-json-schema";


export const getAvatarRoute: RouteOptions<
  Server,
  IncomingMessage,
  ServerResponse,
  { Params: contracts.GetAvatarParams }
> = {
  method: "GET",
  url: "/avatar/:uuid",
  schema: {
    operationId: "getAvatar",
    summary: "Get a user's avatar",
    description: "Returns the public WebP avatar identified by its UUID.",
    tags: ["users"],
    params: toJsonSchema(contracts.GetAvatarParamsSchema, {
      typeMode: "input",
      errorMode: "throw",
    }),
    response: {
      200: {
        content: {
          "image/webp": {
            schema: { type: "string", format: "binary" },
          },
        },
      },
      400: { $ref: "HttpError" },
      404: { $ref: "HttpError" },
      500: { $ref: "HttpError" },
    },
  },
  handler: async (request, reply) => {
    const { uuid } = request.params;
    
    const [avatar] = await request.server.drizzle
      .select({ data: tables.avatar.data })
      .from(tables.avatar)
      .where(eq(tables.avatar.uuid, uuid))
      .limit(1);

    if (!avatar?.data) {
      throw request.server.httpErrors.notFound("Avatar not found");
    }

    return reply
      .type("image/webp")
      .header("Cache-Control", "public, max-age=31536000, immutable")
      .header("Content-Disposition", `inline; filename="${uuid}.webp"`)
      .send(avatar.data);
  },
};
