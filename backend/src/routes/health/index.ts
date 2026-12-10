import type { FastifyInstance } from "fastify";

import { getLiveRoute } from "./live.js";


export async function healthRoutes(app: FastifyInstance) {
  app.route(getLiveRoute);
}
