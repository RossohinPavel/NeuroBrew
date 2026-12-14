import * as contracts from "@shared/contracts";
import * as tables from "../../database/index.js";
import type { IncomingMessage, Server, ServerResponse } from "node:http";
import { eq } from "drizzle-orm";
import { randomUUID } from "node:crypto";
import type { RouteOptions } from "fastify";
import type { SignPayloadType } from "@fastify/jwt";
import { toJsonSchema } from "@valibot/to-json-schema";
import { verify } from "argon2";


export const loginRoute: RouteOptions<
  Server,
  IncomingMessage,
  ServerResponse,
  { Body: contracts.LoginRequest; Reply: contracts.LoginResponse }
> = {
  method: "POST",
  url: "/login",
  schema: {
    operationId: "login",
    summary: "Log in a user",
    description: "Authenticates a user and starts a new session.",
    tags: ["auth"],
    body: toJsonSchema(contracts.LoginRequestSchema, {
      typeMode: "input",
      errorMode: "throw",
    }),
    response: {
      200: toJsonSchema(contracts.LoginResponseSchema, {
        typeMode: "output",
        errorMode: "throw",
      }),
      401: { $ref: "HttpError" },
      500: { $ref: "HttpError" },
    },
  },
  // Проверяет учётные данные пользователя и выдаёт токены сессии.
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

    const sessionId = randomUUID();
    const accessToken = request.server.jwt.access.sign(
      { userId: user.id },
      { jti: sessionId },
    );
    const refreshTokenPayload: SignPayloadType = { userId: user.id };
    const refreshToken = request.server.jwt.refresh.sign(refreshTokenPayload, {
      jti: sessionId,
      mutatePayload: true,
    });

    if (refreshTokenPayload.iat === undefined || refreshTokenPayload.exp === undefined) {
      throw new Error("Refresh token timestamps are missing");
    }

    await request.server.drizzle
      .insert(tables.authSession)
      .values({
        id: sessionId,
        userId: user.id,
        createdAt: new Date(refreshTokenPayload.iat * 1000),
        expiresAt: new Date(refreshTokenPayload.exp * 1000),
      });

    return reply.code(200).send({
      accessToken,
      refreshToken,
      tokenType: "Bearer",
      expiresIn: 900,
      user: {
        // passwordHash отсутствует в схеме ответа и отсекается при сериализации Fastify.
        ...user,
        createdAt: user.createdAt.toISOString(),
      },
    });
  },
};
