import type * as contracts from "@shared/contracts";
import * as tables from "../../database/index.js";
import { hash, verify } from "argon2";
import { eq } from "drizzle-orm";
import type { RouteHandler } from "fastify";


export const register: RouteHandler<{
  Body: contracts.RegisterRequest;
  Reply: contracts.RegisterResponse;
}> = async (req, res) => {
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
};

export const login: RouteHandler<{
  Body: contracts.LoginRequest;
  Reply: contracts.RegisterResponse;
}> = async (req, res) => {
  const { email, password } = req.body;

  const [user] = await req.server.drizzle
    .select()
    .from(tables.user)
    .where(eq(tables.user.email, email))
    .limit(1);

  if (!user || !await verify(user.passwordHash, password)) {
    throw req.server.httpErrors.unauthorized("Invalid email or password");
  }

  return res.code(200).send({
    accessToken: req.server.jwt.access.sign({ userId: user.id }),
    refreshToken: req.server.jwt.refresh.sign({ userId: user.id }),
    tokenType: "Bearer",
    expiresIn: 900,
    user: {
      // passwordHash отсутствует в схеме ответа и отсекается при сериализации Fastify.
      ...user,
      createdAt: user.createdAt.toISOString(),
    },
  });
};

export const refresh: RouteHandler<{
  Reply: contracts.RefreshResponse;
}> = async (req, res) => {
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
};

export const me: RouteHandler<{
  Reply: contracts.CurrentUserResponse;
}> = async (req, res) => {
  const { userId } = req.user;

  const [user] = await req.server.drizzle
    .select()
    .from(tables.user)
    .where(eq(tables.user.id, userId))
    .limit(1);

  if (!user) {
    throw req.server.httpErrors.unauthorized("Invalid access token");
  }

  return res.code(200).send({
    ...user,
    createdAt: user.createdAt.toISOString(),
  });
};
