import type { FastifyInstance } from "fastify";

import { getLiveRoute } from "./get-live.js";


export async function healthRoutes(app: FastifyInstance) {
  app.route(getLiveRoute);
}
