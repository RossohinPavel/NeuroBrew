import type * as contracts from "@shared/contracts";
import * as tables from "../../database/index.js";
import { eq } from "drizzle-orm";
import type { RouteHandler } from "fastify";


export const getMe: RouteHandler<{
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
