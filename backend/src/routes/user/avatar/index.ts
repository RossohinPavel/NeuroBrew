import type { FastifyInstance } from "fastify";
import { putAvatarRoute } from "./put-avatar.js";


export async function avatarRoutes(app: FastifyInstance) {
  app.addContentTypeParser(
    ["image/png", "image/jpeg", "image/webp"],
    { parseAs: "buffer", bodyLimit: 1024 * 1024 },
    (_request, body, done) => done(null, body.toString("latin1")),
  );

  app.route(putAvatarRoute);
}
