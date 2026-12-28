import type { FetchOptions } from "nuxt/app";
import { unixSecondsToDate } from "../utils/date";
import { ApiCookie } from "./constants";
import { getWebRefreshUrl } from "./endpoints/auth/auth";


const refreshLock: { promise: Promise<void> | undefined } = { promise: undefined };

export const ensureClientSession = (baseURL: FetchOptions["baseURL"]) => {
  if (!refreshLock.promise) {
    refreshLock.promise = Promise.resolve()
      .then(() => window.cookieStore.get(ApiCookie.accessTokenExpiredAt.name))
      .then((cookie) => {
        const expiresAt = unixSecondsToDate(cookie?.value);

        if (expiresAt && expiresAt.getTime() < Date.now()) {
          return $fetch<void>(getWebRefreshUrl(), {
            baseURL,
            method: "POST",
            credentials: "include",
          });
        }
      })
      .finally(() => {
        refreshLock.promise = undefined;
      });
  }

  return refreshLock.promise;
};
