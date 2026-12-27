import type { FetchOptions } from "nuxt/app";
import { ensureBrowserSession } from "./session.client";
import { ensureServerSession } from "./session.server";
import { $fetch, useRuntimeConfig } from "#imports";


type OperationMeta = {
  security?: Record<string, string[]>[];
};

export async function apiFetch<T>(url: string, options: FetchOptions, meta: OperationMeta) {
  const config = useRuntimeConfig();
  const needsSession = meta.security?.some((scheme) => "accessCookieAuth" in scheme) ?? false;
  const headers = new Headers(options.headers);
  headers.delete("cookie");

  const request = {
    ...options,
    body: options.body ?? undefined,
    headers,
  };

  if (import.meta.server) {
    const baseURL = config.apiBaseInternal;

    if (needsSession) {
      const cookie = await ensureServerSession(baseURL);
      if (cookie) {
        headers.set("cookie", cookie);
      }
    }

    return $fetch<T>(url, { ...request, baseURL });
  }

  const baseURL = config.public.apiBase;
  const credentials = needsSession ? "include" : options.credentials ?? "omit";

  if (needsSession) {
    await ensureBrowserSession(baseURL);
  }

  return $fetch<T>(url, {
    ...request,
    baseURL,
    credentials,
  });
}
