import { appendResponseHeader } from "h3";
import type { FetchOptions, NuxtRequestEvent } from "nuxt/app";
import { getWebRefreshUrl } from "./endpoints/auth/auth";


export const proxyRequestCookies = (
  event: NuxtRequestEvent | undefined,
  headers: FetchOptions["headers"],
) => {
  const cookies = event?.context.cookies ?? {};
  const cookieHeader = Object.entries(cookies)
    .map(([name, value]) => `${name}=${encodeURIComponent(value)}`)
    .join("; ");

  if (!cookieHeader) {
    return headers;
  }

  const requestHeaders = new Headers(headers);
  requestHeaders.set("cookie", cookieHeader);

  return requestHeaders;
};

export const ensureServerSession = (
  event: NuxtRequestEvent | undefined,
  baseURL: string,
) => {
  const auth = event?.context.auth;
  const expiresAt = auth?.accessTokenExpiredAt;

  if (
    !event 
    || !auth 
    || !auth.isAuthenticated
    || !expiresAt 
    || expiresAt.getTime() >= Date.now()
  ) return;

  auth.refreshPromise ??= Promise.resolve()
    .then(() => proxyRequestCookies(event, undefined))
    .then((headers) => $fetch.raw<void>(getWebRefreshUrl(), {
      baseURL,
      method: "POST",
      headers,
    }))
    .then(({ headers }) => {
      const cookies = event.context.cookies ??= {};

      for (const cookie of headers.getSetCookie()) {
        appendResponseHeader(event, "set-cookie", cookie);

        const [pair] = cookie.split(";", 1);
        const [name, value] = pair?.split("=", 2) ?? [];

        if (name && value !== undefined) {
          cookies[name] = decodeURIComponent(value);
        }
      }
    });

  return auth.refreshPromise;
};
