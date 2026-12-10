import * as contracts from "@shared/contracts";
import * as tables from "../../database/index.js";
import type { IncomingMessage, Server, ServerResponse } from "node:http";
import { hash } from "argon2";
import type { RouteOptions } from "fastify";
import { toJsonSchema } from "@valibot/to-json-schema";


export const registerRoute: RouteOptions<
  Server,
  IncomingMessage,
  ServerResponse,
  { Body: contracts.RegisterRequest; Reply: contracts.RegisterResponse }
> = {
  method: "POST",
  url: "/register",
  schema: {
    operationId: "register",
    summary: "Register a user",
    description: "Creates a new user account.",
    tags: ["auth"],
    body: toJsonSchema(contracts.RegisterRequestSchema, {
      typeMode: "input",
      errorMode: "throw",
    }),
    response: {
      201: toJsonSchema(contracts.RegisterResponseSchema, {
        typeMode: "output",
        errorMode: "throw",
      }),
      409: { $ref: "HttpError" },
      500: { $ref: "HttpError" },
    },
  },
  // Создаёт пользователя и профиль в одной транзакции и выдаёт токены сессии.
  async handler(req, res) {
    const { email, username, password } = req.body;

    const passwordHash = await hash(password);

    // onConflictDoNothing пропускает вставку при конфликте уникальности email или username.
    // В этом случае returning возвращает пустой массив, и мы выбрасываем ошибку 409,
    // чтобы откатить всю транзакцию. Остальные ошибки БД не подавляются.
    const user = await req.server.drizzle.transaction(async (tx) => {
      const [user] = await tx
        .insert(tables.user)
        .values({ email, username, passwordHash })
        .onConflictDoNothing()
        .returning();

      if (!user) {
        throw req.server.httpErrors.conflict("Email or username is already registered");
      }

      await tx
        .insert(tables.profile)
        .values({ userId: user.id });

      return user;
    });

    return res.code(201).send({
      accessToken: req.server.jwt.access.sign({ userId: user.id }),
      refreshToken: req.server.jwt.refresh.sign({ userId: user.id }),
      tokenType: "Bearer",
      expiresIn: 900,
      user: {
        ...user,
        createdAt: user.createdAt.toISOString(),
      },
    });
  },
};
