import { NextResponse, type NextRequest } from "next/server";
import {
  getSessionRefreshRedirectUrl,
  hasAccessToken,
  hasNoSessionCookies,
} from "@/entities/session";


export const proxy = (request: NextRequest) => {
  // eslint-disable-next-line no-console
  console.log(`[proxy] ${request.method} ${request.nextUrl.pathname}`);

  if (hasAccessToken(request.cookies) || hasNoSessionCookies(request.cookies)) {
    return NextResponse.next();
  }

  return NextResponse.redirect(getSessionRefreshRedirectUrl(request.nextUrl), 303);
};

export const config = {
  matcher: "/((?!_next|\\.well-known(?:/|$)).*)",
};
