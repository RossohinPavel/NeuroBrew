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

// В обход Proxy идут /_next и пути с точкой в первом сегменте, включая вложенные пути.
export const config = {
  matcher: "/((?!_next(?:/|$)|[^/]*\\.).*)",
};
