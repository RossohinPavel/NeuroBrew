import "server-only";

import { cookies } from "next/headers";
import { cache } from "react";
import {
  ACCESS_TOKEN_COOKIE_NAME,
  ACCESS_TOKEN_EXPIRED_AT_COOKIE_NAME,
  REFRESH_TOKEN_COOKIE_NAME,
  WEB_REFRESH_PATH,
} from "@/shared/api/constants";
import { ENV } from "@/shared/env";
import type { NextRequest } from "next/server";


export const hasAccessToken = (cookieStore: Pick<NextRequest["cookies"], "has">) => {
  return cookieStore.has(ACCESS_TOKEN_COOKIE_NAME);
};

export const hasNoSessionCookies = (cookieStore: Pick<NextRequest["cookies"], "has">) => {
  return (
    !cookieStore.has(ACCESS_TOKEN_COOKIE_NAME) &&
    !cookieStore.has(REFRESH_TOKEN_COOKIE_NAME) &&
    !cookieStore.has(ACCESS_TOKEN_EXPIRED_AT_COOKIE_NAME)
  );
};

export const isAuthorized = cache(async () => {
  const cookieStore = await cookies();

  return hasAccessToken(cookieStore);
});

export const getSessionRefreshRedirectUrl = (returnUrl: NextRequest["nextUrl"]) => {
  const refreshUrl = new URL(WEB_REFRESH_PATH, ENV.NEXT_PUBLIC_BACKEND_URL);
  refreshUrl.searchParams.set("redirectTo", `${returnUrl.pathname}${returnUrl.search}`);

  return refreshUrl;
};
