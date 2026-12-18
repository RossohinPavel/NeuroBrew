import { deleteAvatarRoute } from "./delete-avatar.js";
import type { FastifyInstance } from "fastify";
import { putAvatarRoute } from "./put-avatar.js";


export async function avatarRoutes(app: FastifyInstance) {
  app.route(putAvatarRoute);
  app.route(deleteAvatarRoute);
}
