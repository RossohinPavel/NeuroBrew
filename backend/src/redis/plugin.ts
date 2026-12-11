import { createAppRedis } from "./main.js";
import fastifyPlugin from "fastify-plugin";


declare module "fastify" {
  interface FastifyInstance {
    appRedis: ReturnType<typeof createAppRedis>;
  }
}

// Открывает методы приложения для работы с Redis через декоратор Fastify.
export const appRedisPlugin = fastifyPlugin(
  async (server) => {
    server.decorate("appRedis", createAppRedis(server));
  },
  { name: "appRedis", dependencies: ["@fastify/redis"] },
);
