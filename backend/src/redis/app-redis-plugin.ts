import { createAppRedis } from "./app-redis.js";
import fastifyPlugin from "fastify-plugin";


declare module "fastify" {
  interface FastifyInstance {
    appRedis: ReturnType<typeof createAppRedis>;
  }
}

// Регистрирует обёртку после @fastify/redis для использования в маршрутах.
export const appRedisPlugin = fastifyPlugin(
  async (server) => {
    server.decorate("appRedis", createAppRedis(server));
  },
  { name: "appRedis", dependencies: ["@fastify/redis"] },
);
