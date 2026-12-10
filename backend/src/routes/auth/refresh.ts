import * as contracts from "@shared/contracts";
import * as tables from "../../database/index.js";
import type { IncomingMessage, Server, ServerResponse } from "node:http";
import { eq } from "drizzle-orm";
import { requireRefreshToken } from "../../session/session.guard.js";
import type { RouteOptions } from "fastify";
import { toJsonSchema } from "@valibot/to-json-schema";


export const refreshRoute: RouteOptions<
  Server,
  IncomingMessage,
  ServerResponse,
  { Reply: contracts.RefreshResponse }
> = {
  method: "POST",
  url: "/refresh",
  schema: {
    operationId: "refresh",
    summary: "Refresh authentication",
    description: "Renews authentication for the current session.",
    tags: ["auth"],
    security: [{ bearerAuth: [] }],
    response: {
      200: toJsonSchema(contracts.RefreshResponseSchema, {
        typeMode: "output",
        errorMode: "throw",
      }),
      400: { $ref: "HttpError" },
      401: { $ref: "HttpError" },
      500: { $ref: "HttpError" },
    },
  },
  onRequest: requireRefreshToken,
  // Проверяет пользователя текущей сессии и обновляет токен доступа.
  async handler(req, res) {
    // Это стандартное поле jwt плагина, поэтому используем его.
    const { userId } = req.user;

    const [user] = await req.server.drizzle
      .select({ id: tables.user.id })
      .from(tables.user)
      .where(eq(tables.user.id, userId))
      .limit(1);

    if (!user) {
      throw req.server.httpErrors.unauthorized("Invalid refresh token");
    }

    return res.code(200).send({
      accessToken: req.server.jwt.access.sign({ userId: user.id }),
      refreshToken: req.server.jwt.refresh.lookupToken(req),
      tokenType: "Bearer",
      expiresIn: 900,
    });
  },
};
