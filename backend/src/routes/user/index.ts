import type { FastifyInstance } from "fastify";

import { getUserRoute } from "./get-user.js";


export async function userRoutes(app: FastifyInstance) {
  app.route(getUserRoute);
}
