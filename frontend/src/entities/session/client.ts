import { parseCookie } from "cookie";
import { webRefresh } from "@/shared/api/generated/endpoints/auth/auth";
import { unixSecondsToDate } from "@/shared/utils";
import { ACCESS_TOKEN_EXPIRED_AT_COOKIE_NAME } from "./cookies";


let refreshPromise: ReturnType<typeof webRefresh> | undefined;

export const clientFetchWithSession: typeof fetch = async (input, init) => {
  const expiresAtCookie = parseCookie(document.cookie)[ACCESS_TOKEN_EXPIRED_AT_COOKIE_NAME];
  const expiresAt = unixSecondsToDate(expiresAtCookie);

  if (expiresAt && expiresAt.getTime() < Date.now()) {
    refreshPromise ??= webRefresh({ credentials: "include" })
      .finally(() => {
        refreshPromise = undefined;
      });

    await refreshPromise;
  }

  return fetch(input, { ...init, credentials: "include" });
};
