import "server-only";

import type { ApiRequestInit } from "@/shared/api/fetcher";
import { refresh as refreshRequest } from "@/shared/api/generated/endpoints";
import type { Login200, Refresh200 } from "@/shared/api/generated/models";
import { ENV } from "@/shared/env";
import type { ResponseCookie } from "next/dist/compiled/@edge-runtime/cookies";
import type { NextRequest, NextResponse } from "next/server";


export const ACCESS_TOKEN_COOKIE = "access-token";
export const REFRESH_TOKEN_COOKIE = "refresh-token";

const COOKIE_CONFIG: Partial<ResponseCookie> = {
  secure: ENV.NODE_ENV === "production",
  sameSite: "lax",
  path: "/",
};

/** Удаляет cookie сессии из хранилища для записи. */
export const clear = (responseCookies: Pick<NextResponse["cookies"], "delete">) => {
  responseCookies
    .delete(ACCESS_TOKEN_COOKIE)
    .delete(REFRESH_TOKEN_COOKIE);
};

/** Возвращает настройки запросов к API при наличии access token в cookie. */
export const getApiOptions = (
  cookieStore: Pick<NextRequest["cookies"], "get">,
): ApiRequestInit | undefined => {
  const accessToken = cookieStore.get(ACCESS_TOKEN_COOKIE)?.value;

  if (accessToken === undefined) {
    return undefined;
  }

  return {
    headers: new Headers([["Authorization", `Bearer ${accessToken}`]]),
    /** Повторяет запрос с новым access token, если прежний истёк во время обращения к API. */
    processResponse: async (response, url, options) => {
      const refreshToken = cookieStore.get(REFRESH_TOKEN_COOKIE)?.value;

      if (response.status !== 401 || refreshToken === undefined) {
        return response;
      }

      const data = await response.clone().json() as { message?: string };

      if (data?.message !== "Authorization token expired") {
        return response;
      }

      const refreshHeaders = new Headers();
      refreshHeaders.set("Authorization", `Bearer ${refreshToken}`);

      const refreshResponse = await refreshRequest({ headers: refreshHeaders });

      if (refreshResponse.status !== 200) {
        return response;
      }

      const retryHeaders = new Headers(options.headers);
      retryHeaders.set("Authorization", `Bearer ${refreshResponse.data.accessToken}`);

      return fetch(url, {
        ...options,
        headers: retryHeaders,
        signal: AbortSignal.timeout(10_000),
      });
    },
  };
};

/** Проверяет наличие обоих токенов сессии в cookie запроса. */
export const has = (requestCookies: Pick<NextRequest["cookies"], "get">) =>
  requestCookies.get(ACCESS_TOKEN_COOKIE) !== undefined &&
  requestCookies.get(REFRESH_TOKEN_COOKIE) !== undefined;

/** Проверяет, что access token отсутствует, а refresh token есть. */
export const needsRefresh = (requestCookies: Pick<NextRequest["cookies"], "get">) =>
  requestCookies.get(ACCESS_TOKEN_COOKIE) === undefined &&
  requestCookies.get(REFRESH_TOKEN_COOKIE) !== undefined;

/** Обновляет токены по refresh token или очищает сессию при неудаче. */
export const refresh = async (
  requestCookies: Pick<NextRequest["cookies"], "get">,
  responseCookies: Pick<NextResponse["cookies"], "set" | "delete">,
) => {
  const refreshToken = requestCookies.get(REFRESH_TOKEN_COOKIE)?.value;

  if (refreshToken !== undefined) {
    const headers = new Headers();
    headers.set("Authorization", `Bearer ${refreshToken}`);

    const result = await refreshRequest({ headers });

    if (result.status === 200) {
      set(responseCookies, result.data);
      return;
    }
  }

  clear(responseCookies);
};

/** Записывает токены сессии в cookie. */
export const set = (
  responseCookies: Pick<NextResponse["cookies"], "set">,
  data: Login200 | Refresh200,
) => {
  responseCookies.set({
    ...COOKIE_CONFIG,
    httpOnly: true,
    name: ACCESS_TOKEN_COOKIE,
    maxAge: data.expiresIn - 30,
    value: data.accessToken,
  });

  responseCookies.set({
    ...COOKIE_CONFIG,
    httpOnly: true,
    name: REFRESH_TOKEN_COOKIE,
    value: data.refreshToken,
  });
};
