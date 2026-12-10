import { authRoutes } from "./auth/routes.js";
import { changelogRoutes } from "./changelog/routes.js";
import type { FastifyPluginAsync } from "fastify";
import { fileRoutes } from "./file/routes.js";
import { healthRoutes } from "./health/routes.js";
import { profileRoutes } from "./user/profile/index.js";
import { projectRoutes } from "./project/routes.js";
import { userRoutes } from "./user/index.js";
import { usersRoutes } from "./users/routes.js";


// Подключает разделы API с их маршрутными префиксами.
export const apiRoutes: FastifyPluginAsync = async (server) => {
  // Роуты приложения непосредственно
  server.register(healthRoutes, { prefix: "/health" });
  server.register(changelogRoutes, { prefix: "/changelog" });
  // Роуты бизнес-части приложения
  server.register(authRoutes, { prefix: "/auth" });
  server.register(userRoutes, { prefix: "/user" });
  server.register(profileRoutes, { prefix: "/user/profile" });
  server.register(usersRoutes, { prefix: "/users" });
  // Эти еще нужно зарефакторить
  server.register(projectRoutes, { prefix: "/project" });
  server.register(fileRoutes, { prefix: "/file" });
};
