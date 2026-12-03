import "server-only";

import type { ApiRequestInit } from "@/shared/api/fetcher";
import { refresh as refreshRequest } from "@/shared/api/generated/endpoints";
import type { Login200, Refresh200, Register201 } from "@/shared/api/generated/models";
import { ENV } from "@/shared/env";
import type { ResponseCookie } from "next/dist/compiled/@edge-runtime/cookies";
import type { NextRequest, NextResponse } from "next/server";


export const ACCESS_TOKEN_COOKIE = "access-token";
export const REFRESH_TOKEN_COOKIE = "refresh-token";
export const USER_ID_COOKIE = "user-id";
export const USERNAME_COOKIE = "username";

export type SessionPayload = {
  userId: number;
  username: string;
};

const COOKIE_CONFIG: Partial<ResponseCookie> = {
  secure: ENV.NODE_ENV === "production",
  sameSite: "lax",
  path: "/",
};

/** Удаляет cookie сессии из хранилища для записи. */
export const clear = (responseCookies: Pick<NextResponse["cookies"], "delete">) => {
  responseCookies
    .delete(ACCESS_TOKEN_COOKIE)
    .delete(REFRESH_TOKEN_COOKIE)
    .delete(USER_ID_COOKIE)
    .delete(USERNAME_COOKIE);
};

/** Возвращает данные пользователя из cookie, если они заполнены корректно. */
export const getPayload = (
  cookieStore: Pick<NextRequest["cookies"], "get">,
): SessionPayload | undefined => {
  const userId = Number(cookieStore.get(USER_ID_COOKIE)?.value);
  const username = cookieStore.get(USERNAME_COOKIE)?.value;

  if (username === undefined || !Number.isSafeInteger(userId)) {
    return undefined;
  }

  return { userId, username };
};

/** Возвращает настройки запросов к API при наличии access token в cookie. */
export const getApiOption = (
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

/** Проверяет наличие userId и username в cookie запроса. */
export const hasPayload = (requestCookies: Pick<NextRequest["cookies"], "get">) =>
  requestCookies.get(USER_ID_COOKIE) !== undefined &&
  requestCookies.get(USERNAME_COOKIE) !== undefined;

/** Проверяет наличие обоих токенов сессии в cookie запроса. */
export const hasTokens = (requestCookies: Pick<NextRequest["cookies"], "get">) =>
  requestCookies.get(ACCESS_TOKEN_COOKIE) !== undefined &&
  requestCookies.get(REFRESH_TOKEN_COOKIE) !== undefined;

/** Проверяет, что access token отсутствует, а refresh token есть. */
export const isExpired = (requestCookies: Pick<NextRequest["cookies"], "get">) =>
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

/** Записывает токены сессии и данные пользователя, если они есть в ответе. */
export const set = (
  responseCookies: Pick<NextResponse["cookies"], "set">,
  data: Login200 | Register201 | Refresh200,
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

  if ("user" in data) {
    responseCookies.set({
      ...COOKIE_CONFIG,
      name: USER_ID_COOKIE,
      value: String(data.user.id),
    });

    responseCookies.set({
      ...COOKIE_CONFIG,
      name: USERNAME_COOKIE,
      value: data.user.username,
    });
  }
};
