import type * as contracts from "@shared/contracts";
import * as tables from "../../database/index.js";
import { eq } from "drizzle-orm";
import type { RouteHandler } from "fastify";


export const getUser: RouteHandler<{
  Querystring: contracts.LookupUserQuery;
  Reply: contracts.PublicUserResponse;
}> = async (req, res) => {
  const { username } = req.query;

  const [user] = await req.server.drizzle
    .select()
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
