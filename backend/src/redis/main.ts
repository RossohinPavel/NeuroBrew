import type { FastifyInstance } from "fastify";
import type { ListChangelogResponse } from "@shared/contracts";


export const createAppRedis = (server: FastifyInstance) => {
  const parseJson = <T>(value: string | null): T | null => {
    if (value === null) {
      return null;
    }

    return JSON.parse(value) as T;
  };

  const onUnavailable = () => {
    server.log.warn("Redis is unavailable");

    return null;
  };

  return {
    // Получает значение по ключу и возвращает null при недоступности Redis.
    get(...args: Parameters<FastifyInstance["redis"]["get"]>) {
      return server.redis.get(...args).catch(onUnavailable);
    },
    // Сохраняет значение и возвращает null при недоступности Redis.
    set(...args: Parameters<FastifyInstance["redis"]["set"]>) {
      return server.redis.set(...args).catch(onUnavailable);
    },
    // Читает список истории изменений и разбирает его из JSON.
    getChangelog() {
      return this.get("changelog").then(parseJson<ListChangelogResponse>);
    },
    // Сохраняет список истории изменений в Redis как JSON.
    setChangelog(entries: ListChangelogResponse) {
      return this.set("changelog", JSON.stringify(entries));
    },
  };
};
