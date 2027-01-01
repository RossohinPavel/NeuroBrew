import "server-only";

import { cookies } from "next/headers";
import { cache } from "react";
import {
  ACCESS_TOKEN_COOKIE_NAME,
  ACCESS_TOKEN_EXPIRED_AT_COOKIE_NAME,
  REFRESH_TOKEN_COOKIE_NAME,
} from "@/shared/api/constants";
import { unixSecondsToDate } from "@/shared/utils";
import type { NextRequest } from "next/server";


export const getSessionOptions = async () => {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get(ACCESS_TOKEN_COOKIE_NAME)?.value;

  if (!accessToken) {
    return undefined;
  }

  return {
    headers: {
      Cookie: `${ACCESS_TOKEN_COOKIE_NAME}=${accessToken}`,
    },
  };
};

export const getSessionRefreshOptions = (cookieStore: Pick<NextRequest["cookies"], "get">) => {
  const refreshToken = cookieStore.get(REFRESH_TOKEN_COOKIE_NAME)?.value;
  const expiresAt = unixSecondsToDate(cookieStore.get(ACCESS_TOKEN_EXPIRED_AT_COOKIE_NAME)?.value);

  if (!refreshToken || !expiresAt || expiresAt.getTime() >= Date.now()) {
    return undefined;
  }

  return {
    headers: {
      Cookie: `${REFRESH_TOKEN_COOKIE_NAME}=${refreshToken}`,
    },
  };
};

export const isAuthorized = cache(async () => {
  const cookieStore = await cookies();

  return cookieStore.has(ACCESS_TOKEN_COOKIE_NAME);
});
