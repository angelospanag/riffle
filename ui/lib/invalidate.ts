import type { QueryClient } from "@tanstack/react-query";
import {
  getCountUnreadQueryKey,
  getListFeedsQueryKey,
  getListPostsQueryKey,
} from "@/client/api";

// Orval query keys are the request URL (plus params), e.g. ["/posts", {...}]
// or ["/feeds/3/unread/count"]. Prefix matching covers list queries; per-id
// queries have no shared prefix, so they're matched by URL pattern.
function invalidateByPath(queryClient: QueryClient, pattern: RegExp) {
  return queryClient.invalidateQueries({
    predicate: (query) => {
      const [path] = query.queryKey;
      return typeof path === "string" && pattern.test(path);
    },
  });
}

export function invalidateFeeds(queryClient: QueryClient) {
  return queryClient.invalidateQueries({ queryKey: getListFeedsQueryKey() });
}

// Everything derived from posts' read state: post lists, single posts,
// the global unread count and every per-feed unread count.
export function invalidateReadState(queryClient: QueryClient) {
  return Promise.all([
    queryClient.invalidateQueries({ queryKey: getListPostsQueryKey() }),
    queryClient.invalidateQueries({ queryKey: getCountUnreadQueryKey() }),
    invalidateByPath(queryClient, /^\/feeds\/\d+\/unread\/count$/),
    invalidateByPath(queryClient, /^\/posts\/\d+$/),
  ]);
}
