import { defineConfig } from "orval";

// Queries that change when posts are read, and when feeds change.
const readState = ["listPosts", "getPost", "countUnread", "countUnreadByFeed"];
const feeds = ["listFeeds", "getFeed"];

export default defineConfig({
  riffle: {
    input: { target: "../api/openapi.yaml" },
    output: {
      target: "client/api.ts",
      schemas: "client/model",
      client: "react-query",
      httpClient: "fetch",
      clean: true,
      // The Next.js proxy (app/api/[...path]/route.ts) serves the Go API at /api.
      baseUrl: "/api",
      override: {
        fetch: {
          includeHttpResponseReturnType: false,
          forceSuccessResponse: true,
        },
        query: {
          signal: true,
          mutationInvalidates: [
            {
              onMutations: ["markPostRead", "markAllRead"],
              invalidates: readState,
            },
            {
              onMutations: [
                "createFeed",
                "updateFeed",
                "deleteFeed",
                "refreshFeeds",
              ],
              invalidates: [...feeds, ...readState],
            },
          ],
        },
      },
    },
  },
});
