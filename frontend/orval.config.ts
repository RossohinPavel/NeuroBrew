import { defineConfig } from "orval";


export default defineConfig({
  api: {
    input: "../backend/.temp/openapi.json",
    output: {
      mode: "tags-split",
      target: "./app/api/generated/endpoints",
      schemas: "./app/api/generated/models",
      client: "vue-query",
      httpClient: "fetch",
      clean: true,
      tagsSplitDeduplication: true,
      override: {
        mutator: {
          path: "./app/api/fetcher.ts",
          name: "apiFetch",
        },
        fetch: {
          includeSecurity: true,
          includeHttpResponseReturnType: false,
          forceSuccessResponse: true,
        },
      },
    },
  },
});
