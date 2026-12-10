import { createChangelogRoute } from "./create-changelog.js";
import type { FastifyInstance } from "fastify";
import { listChangelogRoute } from "./list-changelog.js";


export async function changelogRoutes(app: FastifyInstance) {
  app.route(listChangelogRoute);
  app.route(createChangelogRoute);
}
