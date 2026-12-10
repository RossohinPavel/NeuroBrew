import { createProjectRoute } from "./create-project.js";
import { deleteProjectRoute } from "./delete-project.js";
import type { FastifyInstance } from "fastify";
import { listProjectsRoute } from "./list-projects.js";
import { lookupProjectRoute } from "./lookup-project.js";


export async function projectRoutes(app: FastifyInstance) {
  app.route(lookupProjectRoute);
  app.route(listProjectsRoute);
  app.route(createProjectRoute);
  app.route(deleteProjectRoute);
}
