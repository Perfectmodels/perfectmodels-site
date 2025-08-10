const DEFAULT_STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || process.env.STRAPI_URL || "http://localhost:1337";

export function getStrapiURL(path: string = "") {
  return `${DEFAULT_STRAPI_URL}${path}`;
}

export type FetchOptions = {
  headers?: HeadersInit;
  next?: NextFetchRequestConfig;
  cache?: RequestCache;
};

export async function fetchAPI<T>(path: string, options: FetchOptions = {}): Promise<T> {
  const url = getStrapiURL(path);
  const res = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    next: options.next,
    cache: options.cache,
  });
  if (!res.ok) {
    throw new Error(`Strapi fetch failed: ${res.status} ${res.statusText} — ${url}`);
  }
  return (await res.json()) as T;
}

