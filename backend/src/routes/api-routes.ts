import { avatarRoutes } from "./user/avatar/index.js";
import { changelogRoutes } from "./changelog/index.js";
import type { FastifyPluginAsync } from "fastify";
import { fileRoutes } from "./file/index.js";
import { healthRoutes } from "./health/index.js";
import { profileRoutes } from "./user/profile/index.js";
import { projectRoutes } from "./project/index.js";
import { userRoutes } from "./user/index.js";
import { usersRoutes } from "./users/index.js";
import { webAuthRoutes } from "./auth/web/index.js";


// Подключает разделы API с их маршрутными префиксами.
export const apiRoutes: FastifyPluginAsync = async (server) => {
  // Роуты приложения непосредственно
  server.register(healthRoutes, { prefix: "/health" });
  server.register(changelogRoutes, { prefix: "/changelog" });
  // Роуты бизнес-части приложения
  server.register(webAuthRoutes, { prefix: "/auth/web" });
  server.register(userRoutes, { prefix: "/user" });
  server.register(avatarRoutes, { prefix: "/user/avatar" });
  server.register(profileRoutes, { prefix: "/user/profile" });
  server.register(usersRoutes, { prefix: "/users" });
  server.register(projectRoutes, { prefix: "/project" });
  server.register(fileRoutes, { prefix: "/file" });
};
