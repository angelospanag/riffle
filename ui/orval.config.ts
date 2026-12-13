import { defineConfig } from "orval";

export default defineConfig({
  riffle: {
    input: { target: "../api/openapi.yaml" },
    output: {
      target: "client/api.ts",
      schemas: "client/model",
      client: "react-query",
      httpClient: "fetch",
      clean: true,
      override: {
        mutator: { path: "./lib/custom-fetch.ts", name: "customFetch" },
        fetch: { includeHttpResponseReturnType: false },
        query: { signal: true },
      },
    },
  },
});
