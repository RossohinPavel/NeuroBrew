import { changeEmailRoute } from "./change-email.js";
import { changePasswordRoute } from "./change-password.js";
import { changeUsernameRoute } from "./change-username.js";
import { deleteUserRoute } from "./delete-user.js";
import type { FastifyInstance } from "fastify";
import { getUserRoute } from "./get-user.js";


export async function userRoutes(app: FastifyInstance) {
  app.route(getUserRoute);
  app.route(changeUsernameRoute);
  app.route(changeEmailRoute);
  app.route(changePasswordRoute);
  app.route(deleteUserRoute);
}
