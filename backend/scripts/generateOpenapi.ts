import { join, resolve } from "node:path";
import { mkdir, writeFile } from "node:fs/promises";
import { ajvFilePlugin } from "@fastify/multipart";
import fastify from "fastify";
import { loadEnvFile } from "node:process";
import { Cookie } from "../src/service/auth/cookie.js";
import sensible from "@fastify/sensible";
import swagger from "@fastify/swagger";
import { apiRoutes } from "../src/routes/api-routes.js";


loadEnvFile(".env");

const app = fastify({
  ajv: {
    plugins: [ajvFilePlugin],
  },
});

try {
  await app.register(swagger, {
    openapi: {
      openapi: "3.1.0",
      info: {
        title: "NeuroBrew API",
        version: "1.0.0",
      },
      components: {
        securitySchemes: {
          bearerAuth: {
            type: "http",
            scheme: "bearer",
            bearerFormat: "JWT",
          },
          accessCookieAuth: {
            type: "apiKey",
            in: "cookie",
            name: Cookie.accessToken.name,
          },
          refreshCookieAuth: {
            type: "apiKey",
            in: "cookie",
            name: Cookie.refreshToken.name,
          },
        },
      },
    },
  });
  await app.register(sensible, { sharedSchemaId: "HttpError" });

  await app.register(apiRoutes);
  await app.ready();

  const tempDirectory = resolve(import.meta.dirname, "../.temp");
  await mkdir(tempDirectory, { recursive: true });
  await writeFile(
    join(tempDirectory, "openapi.json"),
    JSON.stringify(app.swagger(), null, 2),
  );
} finally {
  await app.close();
}
