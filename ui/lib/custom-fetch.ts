// Fetch wrapper used by the Orval-generated client (see orval.config.ts).
// The browser always calls the Next.js proxy at /api (app/api/[...path]/route.ts),
// which forwards to the Go API. Non-2xx responses throw the parsed body so
// TanStack Query surfaces it as a typed `error` (e.g. the API's ErrorModel).

const BASE_URL = "/api";

export type ErrorType<E> = E;
export type BodyType<B> = B;

async function parseBody(res: Response): Promise<unknown> {
  if (res.status === 204) return undefined;
  const text = await res.text();
  if (!text) return undefined;
  const contentType = res.headers.get("content-type") ?? "";
  return contentType.includes("json") ? JSON.parse(text) : text;
}

export async function customFetch<T>(
  url: string,
  options: RequestInit = {},
): Promise<T> {
  const res = await fetch(`${BASE_URL}${url}`, options);
  const body = await parseBody(res);
  if (!res.ok) throw body ?? { status: res.status, detail: res.statusText };
  return body as T;
}
