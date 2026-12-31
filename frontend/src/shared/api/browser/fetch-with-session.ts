import { parseCookie } from "cookie";
import { ACCESS_TOKEN_EXPIRED_AT_COOKIE_NAME, WEB_REFRESH_PATH } from "@/shared/api/constants";
import { unixSecondsToDate } from "@/shared/utils";


const refreshUrl = `${process.env.NEXT_PUBLIC_BACKEND_URL}${WEB_REFRESH_PATH}`;
let refreshPromise: Promise<Response> | undefined;

export const fetchWithSession: typeof fetch = async (input, init) => {
  const expiresAtCookie = parseCookie(document.cookie)[ACCESS_TOKEN_EXPIRED_AT_COOKIE_NAME];
  const expiresAt = unixSecondsToDate(expiresAtCookie);

  if (expiresAt && expiresAt.getTime() < Date.now()) {
    // Параллельные запросы ждут одного перевыпуска токенов.
    refreshPromise ??= fetch(refreshUrl, { method: "POST", credentials: "include" })
      .finally(() => {
        refreshPromise = undefined;
      });

    await refreshPromise;
  }

  return fetch(input, { ...init, credentials: "include" });
};
