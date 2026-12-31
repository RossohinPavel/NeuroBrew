import { defineConfig } from "orval";


/*
 * Из одной OpenAPI-схемы генерируются два клиента с разными правилами
 * обработки HTTP-ответов.
 *
 * Серверный клиент обращается к BACKEND_ORIGIN и возвращает
 * { data, status, headers } в том числе при 4xx и 5xx. Это позволяет SSR
 * выбирать поведение по HTTP-статусу и читать заголовки ответа.
 *
 * Клиентские хуки обращаются к NEXT_PUBLIC_BACKEND_URL и отдают тело
 * успешного ответа сразу в data. При 4xx и 5xx запрос отклоняет промис,
 * поэтому TanStack Query применяет свои правила повторных запросов
 * и выставляет error и isError при сбое.
 */
export default defineConfig({
  server: {
    input: "../backend/.temp/openapi.json",
    output: {
      mode: "tags-split",
      target: "src/shared/api/server/endpoints",
      schemas: "src/shared/api/server/models",
      client: "fetch",
      baseUrl: {
        runtime: "process.env.BACKEND_ORIGIN",
      },
      clean: true,
      tagsSplitDeduplication: true,
      override: {
        fetch: {
          includeHttpResponseReturnType: true,
          forceSuccessResponse: false,
          useRuntimeFetcher: true,
        },
      },
    },
  },
  browser: {
    input: "../backend/.temp/openapi.json",
    output: {
      mode: "tags-split",
      target: "src/shared/api/browser/endpoints",
      schemas: "src/shared/api/browser/models",
      client: "react-query",
      httpClient: "fetch",
      baseUrl: {
        runtime: "process.env.NEXT_PUBLIC_BACKEND_URL",
      },
      clean: true,
      tagsSplitDeduplication: true,
      override: {
        fetch: {
          includeHttpResponseReturnType: false,
          forceSuccessResponse: true,
          useRuntimeFetcher: true,
        },
      },
    },
  },
});
