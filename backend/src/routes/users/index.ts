import type { FastifyInstance } from "fastify";

import { lookupUserRoute } from "./lookup-user.js";


export async function usersRoutes(app: FastifyInstance) {
  app.route(lookupUserRoute);
}
