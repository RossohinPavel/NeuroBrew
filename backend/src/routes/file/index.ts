import { createFileRoute } from "./create-file.js";
import type { FastifyInstance } from "fastify";
import { lookupFileRoute } from "./lookup-file.js";
import { listFilesRoute } from "./list-files.js";


export async function fileRoutes(app: FastifyInstance) {
  app.route(lookupFileRoute);
  app.route(listFilesRoute);
  app.route(createFileRoute);
}
