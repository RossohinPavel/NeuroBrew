import * as contracts from "@shared/contracts";
import * as tables from "../../database/index.js";
import { and, eq, isNull } from "drizzle-orm";
import { hash, verify } from "argon2";
import type { IncomingMessage, Server, ServerResponse } from "node:http";
import { requireAccessToken } from "../../service/auth/index.js";
import type { RouteOptions } from "fastify";
import { toJsonSchema } from "@valibot/to-json-schema";


export const changePasswordRoute: RouteOptions<
  Server,
  IncomingMessage,
  ServerResponse,
  { Body: contracts.ChangePasswordRequest }
> = {
  method: "PUT",
  url: "/password",
  schema: {
    operationId: "changePassword",
    summary: "Change current user's password",
    description: "Changes the authenticated user's password.",
    tags: ["user"],
    security: [{ bearerAuth: [] }, { accessCookieAuth: [] }],
    body: toJsonSchema(contracts.ChangePasswordRequestSchema, {
      typeMode: "input",
      errorMode: "throw",
    }),
    response: {
      204: { type: "null" },
      400: { $ref: "HttpError" },
      401: { $ref: "HttpError" },
      500: { $ref: "HttpError" },
    },
  },
  onRequest: requireAccessToken,
  handler: async (request, reply) => {
    const { oldPassword, newPassword } = request.body;

    const [user] = await request.server.drizzle
      .select({ passwordHash: tables.user.passwordHash })
      .from(tables.user)
      .where(eq(tables.user.id, request.user.userId))
      .limit(1);

    if (!user || !await verify(user.passwordHash, oldPassword)) {
      throw request.server.httpErrors.unauthorized("Invalid old password");
    }

    const passwordHash = await hash(newPassword);

    await request.server.drizzle.transaction(async (tx) => {
      const [updatedUser] = await tx
        .update(tables.user)
        .set({ passwordHash })
        .where(and(
          eq(tables.user.id, request.user.userId),
          eq(tables.user.passwordHash, user.passwordHash),
        ))
        .returning({ id: tables.user.id });

      if (!updatedUser) {
        throw request.server.httpErrors.unauthorized("Invalid old password");
      }

      await tx
        .update(tables.authSession)
        .set({ revokedAt: new Date() })
        .where(and(
          eq(tables.authSession.userId, request.user.userId),
          isNull(tables.authSession.revokedAt),
        ));
    });

    return reply.code(204).send();
  },
};
