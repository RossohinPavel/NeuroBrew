import type { FetchOptions } from "nuxt/app";
import { useRequestEvent } from "nuxt/app";
import { ApiCookie } from "./constants";
import { ensureClientSession } from "./fetcher.client";
import { ensureServerSession, proxyRequestCookies } from "./fetcher.server";


export const apiFetch = async <T>(
  url: string,
  options: FetchOptions,
  meta?: { security?: Record<string, string[]>[] },
) => {
  const config = useRuntimeConfig();
  const needsSession = meta?.security?.
    some((scheme) => ApiCookie.accessToken.security in scheme) ?? false;

  if (import.meta.server) {
    const baseURL = config.apiBaseInternal;
    const event = useRequestEvent();

    if (needsSession) {
      await ensureServerSession(event, baseURL);
    }

    const headers = proxyRequestCookies(event, options.headers);

    return $fetch<T>(url, { ...options, baseURL, headers });
  }

  const baseURL = config.public.apiBase;

  if (needsSession) {
    await ensureClientSession(baseURL);
  }

  return $fetch<T>(url, { ...options, baseURL });
};
