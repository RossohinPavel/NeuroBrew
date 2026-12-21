import * as contracts from "@shared/contracts";
import * as tables from "../../../database/index.js";
import type { IncomingMessage, Server, ServerResponse } from "node:http";
import { hash } from "argon2";
import type { RouteOptions } from "fastify";
import { toJsonSchema } from "@valibot/to-json-schema";


export const registerRoute: RouteOptions<
  Server,
  IncomingMessage,
  ServerResponse,
  { Body: contracts.RegisterRequest; Reply: contracts.WebTokenResponse }
> = {
  method: "POST",
  url: "/register",
  schema: {
    operationId: "webRegister",
    summary: "Register a user",
    description: "Creates a new user account and starts a session.",
    tags: ["auth"],
    body: toJsonSchema(contracts.RegisterRequestSchema, {
      typeMode: "input",
      errorMode: "throw",
    }),
    response: {
      201: toJsonSchema(contracts.WebTokenResponseSchema, {
        typeMode: "output",
        errorMode: "throw",
      }),
      409: { $ref: "HttpError" },
      500: { $ref: "HttpError" },
    },
  },
  // Создаёт пользователя, профиль и аватар в одной транзакции.
  handler: async (request, reply) => {
    const { email, username, password } = request.body;

    const passwordHash = await hash(password);

    // onConflictDoNothing пропускает вставку при конфликте уникальности email или username.
    // В этом случае returning возвращает пустой массив, и мы выбрасываем ошибку 409,
    // чтобы откатить всю транзакцию. Остальные ошибки БД не подавляются.
    const userId = await request.server.drizzle.transaction(async (tx) => {
      const [user] = await tx
        .insert(tables.user)
        .values({ email, username, passwordHash })
        .onConflictDoNothing()
        .returning();

      if (!user) {
        throw request.server.httpErrors.conflict("Email or username is already registered");
      }

      await Promise.all([
        tx.insert(tables.profile).values({ userId: user.id }),
        tx.insert(tables.avatar).values({ userId: user.id }),
      ]);

      return user.id;
    });

    const { webToken, refreshCookie } = await request.server.service.auth.createWebSession(userId);

    return reply.code(201).setCookie(...refreshCookie).send(webToken);
  },
};
