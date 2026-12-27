import { defineConfig } from "orval";


export default defineConfig({
  api: {
    input: "../backend/.temp/openapi.json",
    output: {
      mode: "tags-split",
      target: "./shared/api/endpoints",
      schemas: "./shared/api/models",
      client: "vue-query",
      httpClient: "fetch",
      clean: true,
      tagsSplitDeduplication: true,
      override: {
        mutator: {
          path: "./shared/api/fetcher.ts",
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
