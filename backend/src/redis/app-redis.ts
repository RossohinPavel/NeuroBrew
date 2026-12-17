import { FastifyClassPlugin } from "../plugins/fastify-class-plugin.js";
import type { FastifyInstance } from "fastify";
import type { ListChangelogResponse } from "@shared/contracts";


/*
 * Предоставляет команды Redis и операции с кешем приложения.
 * При ошибке Redis возвращает null вместо отклонения промиса, чтобы сбой кеша не прерывал запрос.
 */
export class AppRedis extends FastifyClassPlugin<Pick<FastifyInstance, "redis">> {
  // Преобразует строку из кеша в объект; null сохраняет, некорректный JSON выбрасывает ошибку.
  private parseJson<T>(value: string | null): T | null {
    return value === null ? null : (JSON.parse(value) as T);
  }

  // Возвращает значение для неуспешной операции с Redis.
  private onUnavailable() {
    return null;
  }

  // Читает строку по ключу; если ключа нет, возвращает null.
  get(...args: Parameters<FastifyInstance["redis"]["get"]>) {
    return this.server.redis.get(...args).catch(this.onUnavailable);
  }

  // Записывает значение по ключу.
  set(...args: Parameters<FastifyInstance["redis"]["set"]>) {
    return this.server.redis.set(...args).catch(this.onUnavailable);
  }

  // Удаляет ключи и возвращает число удалённых.
  del(...keys: Parameters<FastifyInstance["redis"]["del"]>[0]) {
    return this.server.redis.del(...keys).catch(this.onUnavailable);
  }

  // Читает список changelog из кеша; если записи нет, возвращает null.
  getChangelog() {
    return this.get("changelog").then(this.parseJson<ListChangelogResponse>);
  }

  // Сохраняет сериализованный список changelog в кеше.
  setChangelog(entries: ListChangelogResponse) {
    return this.set("changelog", JSON.stringify(entries));
  }

  // Удаляет список changelog из кеша, чтобы следующий запрос перечитал его из базы.
  delChangelog() {
    return this.del("changelog");
  }
}
