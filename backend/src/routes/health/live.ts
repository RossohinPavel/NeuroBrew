import * as contracts from "@shared/contracts";
import type { IncomingMessage, Server, ServerResponse } from "node:http";
import type { RouteOptions } from "fastify";
import { sql } from "drizzle-orm";
import { toJsonSchema } from "@valibot/to-json-schema";


const checkDependency = (
  check: PromiseLike<unknown>,
  errorStatus: "fail" | "warn" = "fail",
): Promise<contracts.LiveResponse["detail"]["postgres"]> =>
  Promise.resolve(check)
    .then(() => ({ status: "pass" as const }))
    .catch((error) => ({
      status: errorStatus,
      output: error instanceof Error ? error.message : String(error),
    }));

// Придерживаемся спецификации: RFC 8663.
export const getLiveRoute: RouteOptions<
  Server,
  IncomingMessage,
  ServerResponse,
  { Reply: { 200: contracts.LiveResponse; 503: contracts.LiveResponse } }
> = {
  method: "GET",
  url: "/live",
  schema: {
    operationId: "health",
    summary: "Check service health",
    description: "Returns the current health status of the backend service.",
    tags: ["health"],
    response: {
      200: toJsonSchema(contracts.LiveResponseSchema, {
        typeMode: "output",
        errorMode: "throw",
      }),
      503: toJsonSchema(contracts.LiveResponseSchema, {
        typeMode: "output",
        errorMode: "throw",
      }),
    },
  },
  // Отвечает внешнему сервису, жив ли процесс и его зависимости.
  handler: async (request, reply) => {
    const [postgres, redis] = await Promise.all([
      checkDependency(request.server.drizzle.execute(sql`select 1`)),
      checkDependency(request.server.redis.ping()),
    ]);

    const status = [postgres, redis].reduce<contracts.LiveResponse["status"]>(
      (result, value) => value.status === "fail" ? "fail" : result,
      "pass",
    );

    return reply.code(status === "pass" ? 200 : 503).send({
      status,
      timestamp: new Date().toISOString(),
      detail: {
        backend: { status: "pass" },
        postgres,
        redis,
      },
    });
  },
};
