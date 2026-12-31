import "server-only";

import { parseSetCookie, stringifyCookie } from "cookie";
import { cookies } from "next/headers";
import { cache } from "react";
import { getWebRefreshUrl } from "@/shared/api/generated/endpoints/auth/auth";
import {
  ACCESS_TOKEN_COOKIE_NAME,
  ACCESS_TOKEN_EXPIRED_AT_COOKIE_NAME,
  REFRESH_TOKEN_COOKIE_NAME,
} from "@/shared/api/constants";
import { ENV } from "@/shared/env";
import { unixSecondsToDate } from "@/shared/utils";
import type { NextRequest, NextResponse } from "next/server";


// Записи живут до завершения процесса.
// Новые URL могут привести к неограниченному росту потребления памяти.
const backendUrls = new Map<string, URL>();

export const isAuthorized = cache(async () => {
  const cookieStore = await cookies();

  return cookieStore.has(ACCESS_TOKEN_COOKIE_NAME);
});

export const serverFetch: typeof fetch = async (input, init) => {
  const inputUrl = input instanceof Request ? input.url : String(input);
  let cachedUrl = backendUrls.get(inputUrl);

  if (cachedUrl === undefined) {
    const url = new URL(inputUrl, ENV.NEXT_PUBLIC_BACKEND_URL);
    const backendOrigin = new URL(ENV.BACKEND_ORIGIN);
    url.protocol = backendOrigin.protocol;
    url.hostname = backendOrigin.hostname;
    url.port = backendOrigin.port;

    cachedUrl = url;
    backendUrls.set(inputUrl, cachedUrl);
  }

  return fetch(cachedUrl, init);
};

export const rotateSessionTokens = async (
  requestCookies: NextRequest["cookies"],
  responseCookies: NextResponse["cookies"],
) => {
  const hasAccessToken = requestCookies.has(ACCESS_TOKEN_COOKIE_NAME);
  const refreshToken = requestCookies.get(REFRESH_TOKEN_COOKIE_NAME);
  const expiresAtCookie = requestCookies.get(ACCESS_TOKEN_EXPIRED_AT_COOKIE_NAME);

  if (hasAccessToken || (!refreshToken && !expiresAtCookie)) {
    return;
  }

  const expiresAt = unixSecondsToDate(expiresAtCookie?.value);

  if (refreshToken?.value && expiresAt && expiresAt.getTime() < Date.now()) {
    // Нужен исходный Response, чтобы перенести Set-Cookie из ответа бэкенда в ответ Next.js.
    const response = await serverFetch(getWebRefreshUrl(), {
      method: "POST",
      headers: {
        cookie: stringifyCookie({ [REFRESH_TOKEN_COOKIE_NAME]: refreshToken.value }),
      },
    });

    for (const header of response.headers.getSetCookie()) {
      const cookie = parseSetCookie(header);

      responseCookies.set({ ...cookie, value: cookie.value ?? "" });
    }
  } else {
    responseCookies.delete(ACCESS_TOKEN_COOKIE_NAME);
    responseCookies.delete(REFRESH_TOKEN_COOKIE_NAME);
    responseCookies.delete(ACCESS_TOKEN_EXPIRED_AT_COOKIE_NAME);
  }
};

const getAccessToken = cache(async () => {
  const cookieStore = await cookies();

  return cookieStore.get(ACCESS_TOKEN_COOKIE_NAME)?.value;
});

export const serverFetchWithSession: typeof fetch = async (input, init) => {
  const accessToken = await getAccessToken();

  const headers = new Headers(init?.headers);
  headers.set("cookie", stringifyCookie({ [ACCESS_TOKEN_COOKIE_NAME]: accessToken }));

  return serverFetch(input, { ...init, headers });
};
