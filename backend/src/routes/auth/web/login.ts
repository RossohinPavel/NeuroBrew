import * as contracts from "@shared/contracts";
import * as tables from "../../../database/index.js";
import type { IncomingMessage, Server, ServerResponse } from "node:http";
import { eq } from "drizzle-orm";
import type { RouteOptions } from "fastify";
import { toJsonSchema } from "@valibot/to-json-schema";
import { verify } from "argon2";


export const loginRoute: RouteOptions<
  Server,
  IncomingMessage,
  ServerResponse,
  { Body: contracts.LoginRequest; Reply: contracts.WebTokenResponse }
> = {
  method: "POST",
  url: "/login",
  schema: {
    operationId: "webLogin",
    summary: "Log in a user",
    description: "Authenticates a user and starts a new session.",
    tags: ["auth"],
    body: toJsonSchema(contracts.LoginRequestSchema, {
      typeMode: "input",
      errorMode: "throw",
    }),
    response: {
      200: toJsonSchema(contracts.WebTokenResponseSchema, {
        typeMode: "output",
        errorMode: "throw",
      }),
      401: { $ref: "HttpError" },
      500: { $ref: "HttpError" },
    },
  },
  // Проверяет учётные данные и выдаёт refresh-токен в HttpOnly cookie.
  handler: async (request, reply) => {
    const { email, password } = request.body;

    const [user] = await request.server.drizzle
      .select()
      .from(tables.user)
      .where(eq(tables.user.email, email))
      .limit(1);

    if (!user || !await verify(user.passwordHash, password)) {
      throw request.server.httpErrors.unauthorized("Invalid email or password");
    }

    const { webToken, refreshCookie } = await request.server.service.auth.createWebSession(user.id);

    return reply.code(200).setCookie(...refreshCookie).send(webToken);
  },
};
