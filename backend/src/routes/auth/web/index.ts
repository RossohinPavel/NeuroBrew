import type { FastifyInstance } from "fastify";
import { loginRoute } from "./login.js";
import { logoutRoute } from "./logout.js";
import { refreshRoute } from "./refresh.js";
import { registerRoute } from "./register.js";


export async function webAuthRoutes(app: FastifyInstance) {
  app.route(registerRoute);
  app.route(loginRoute);
  app.route(logoutRoute);
  app.route(refreshRoute);
}
