import { AppRedis } from "./app-redis.js";
import fastifyPlugin from "fastify-plugin";


declare module "fastify" {
  interface FastifyInstance {
    appRedis: AppRedis;
  }
}

// Регистрирует обёртку после @fastify/redis для использования в маршрутах.
export const appRedisPlugin = fastifyPlugin(
  (server) => {
    server.decorate("appRedis", new AppRedis(server));
  },
  { name: "appRedis", dependencies: ["@fastify/redis"] },
);
