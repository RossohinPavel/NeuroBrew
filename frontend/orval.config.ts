import { defineConfig } from "orval";


export default defineConfig({
  api: {
    input: "../backend/.temp/openapi.json",
    output: {
      mode: "tags-split",
      target: "src/shared/api/generated/endpoints",
      schemas: "src/shared/api/generated/models",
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
