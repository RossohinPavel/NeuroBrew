import type { FastifyInstance } from "fastify";
import type { ListChangelogResponse } from "@shared/contracts";


/*
 * Предоставляет команды Redis и операции с кешем приложения.
 * Отклонённые команды записывает в лог и возвращает null, чтобы сбой кеша не прерывал запрос.
 */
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
    get(...args: Parameters<FastifyInstance["redis"]["get"]>) {
      return server.redis.get(...args).catch(onUnavailable);
    },
    set(...args: Parameters<FastifyInstance["redis"]["set"]>) {
      return server.redis.set(...args).catch(onUnavailable);
    },
    del(...keys: Parameters<FastifyInstance["redis"]["del"]>[0]) {
      return server.redis.del(...keys).catch(onUnavailable);
    },
    // Возвращает кешированный список changelog или null, если записи нет.
    getChangelog() {
      return this.get("changelog").then(parseJson<ListChangelogResponse>);
    },
    // Обновляет кеш changelog сериализованным списком записей.
    setChangelog(entries: ListChangelogResponse) {
      return this.set("changelog", JSON.stringify(entries));
    },
    // Удаляет кеш changelog, чтобы следующий запрос перечитал список.
    delChangelog() {
      return this.del("changelog");
    },
  };
};
