import type * as contracts from "@shared/contracts";
import * as tables from "../../database/index.js";
import { eq } from "drizzle-orm";
import type { RouteHandler } from "fastify";


export const getUser: RouteHandler<{
  Reply: contracts.UserResponse;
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

// Возвращает профиль пользователя, определённого токеном доступа.
export const getProfile: RouteHandler<{
  Reply: contracts.ProfileResponse;
}> = async (req, res) => {
  const { userId } = req.user;

  const [profile] = await req.server.drizzle
    .select()
    .from(tables.profile)
    .where(eq(tables.profile.userId, userId))
    .limit(1);

  if (!profile) {
    throw req.server.httpErrors.notFound("Profile not found");
  }

  return res.code(200).send({
    userId: profile.userId,
    name: profile.name ?? undefined,
    bio: profile.bio ?? undefined,
    location: profile.location ?? undefined,
  });
};
