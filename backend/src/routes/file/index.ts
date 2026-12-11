import { createFileRoute } from "./create-file.js";
import type { FastifyInstance } from "fastify";
import { listFilesRoute } from "./list-files.js";
import { lookupFileRoute } from "./lookup-file.js";


export async function fileRoutes(app: FastifyInstance) {
  app.route(lookupFileRoute);
  app.route(listFilesRoute);
  app.route(createFileRoute);
}
