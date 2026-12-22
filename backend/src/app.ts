import { accessTokenOption, refreshTokenOption } from "./service/auth/jwt.js";
import { apiRoutes } from "./routes/api-routes.js";
import { appRedisPlugin } from "./redis/index.js";
import { drizzlePlugin } from "./database/drizzle-plugin.js";
import { ENV } from "./config/index.js";
import fastify from "fastify";
import fastifyCookie from "@fastify/cookie";
import fastifyCors from "@fastify/cors";
import fastifyJwt from "@fastify/jwt";
import fastifyRedis from "@fastify/redis";
import multipart from "@fastify/multipart";
import sensible from "@fastify/sensible";
import { servicePlugin } from "./service/index.js";


export const app = fastify({
  ajv: {
    plugins: [multipart.ajvFilePlugin],
  },
  logger: ENV.NODE_ENV !== "development" ? true : {
    transport: {
      target: "@fastify/one-line-logger",
      options: { customTimeFormat: "yyyy-mm-dd HH:MM:ss" },
    },
  },
});

// Плагины
if (ENV.NODE_ENV === "development") {
  app.register(fastifyCors, {
    origin: ENV.CORS_ALLOWED_ORIGIN,
    methods: ["GET", "HEAD", "POST", "PUT", "PATCH", "DELETE"],
    credentials: true,
  });
}

app.register(fastifyCookie);
app.register(fastifyJwt, accessTokenOption);
app.register(fastifyJwt, refreshTokenOption);
app.register(sensible, { sharedSchemaId: "HttpError" });
app.register(multipart, {
  attachFieldsToBody: true,
  limits: {
    fileSize: 1024 * 1024,
    files: 1,
    fields: 0,
    parts: 1,
  },
});

// Внешние сервисы
app.register(fastifyRedis, {
  url: ENV.REDIS_URL,
  keyPrefix: "backend:",
});
app.register(appRedisPlugin);
app.register(drizzlePlugin, { url: ENV.DATABASE_URL });
app.register(servicePlugin);

// Роуты
app.register(apiRoutes);
