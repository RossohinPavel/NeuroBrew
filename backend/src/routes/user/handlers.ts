import type * as contracts from "@shared/contracts";
import * as tables from "../../database/index.js";
import { eq } from "drizzle-orm";
import type { RouteHandler } from "fastify";


export const getUser: RouteHandler<{
  Body: contracts.GetUserRequest;
  Reply: contracts.UserResponse;
}> = async (req, res) => {
  const { username } = req.body;

  const [user] = await req.server.drizzle
    .select({
      id: tables.user.id,
      email: tables.user.email,
      username: tables.user.username,
      createdAt: tables.user.createdAt,
    })
    .from(tables.user)
    .where(eq(tables.user.username, username))
    .limit(1);

  if (!user) {
    throw req.server.httpErrors.notFound("User not found");
  }

  return res.code(200).send({
    ...user,
    createdAt: user.createdAt.toISOString(),
  });
};
