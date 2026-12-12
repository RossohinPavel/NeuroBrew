import type { FastifyInstance } from "fastify";

import { getProfileRoute } from "./get-profile.js";
import { patchProfileRoute } from "./patch-profile.js";


export async function profileRoutes(app: FastifyInstance) {
  app.route(getProfileRoute);
  app.route(patchProfileRoute);
}
