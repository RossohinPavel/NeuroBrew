import type { FastifyInstance } from "fastify";

import { getAvatarRoute } from "./get-avatar.js";
import { lookupUserRoute } from "./lookup-user.js";


export async function usersRoutes(app: FastifyInstance) {
  app.route(lookupUserRoute);
  app.route(getAvatarRoute);
}
