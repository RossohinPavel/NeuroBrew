import { NextResponse, type NextRequest } from "next/server";
import { parseSetCookie } from "cookie";
import { getSessionRefreshOptions } from "@/entities/session";
import { webRefresh } from "@/shared/api/server/endpoints/auth/auth";


export const proxy = async (request: NextRequest) => {
  // eslint-disable-next-line no-console
  console.log(`[proxy] ${request.method} ${request.nextUrl.pathname}`);

  const response = NextResponse.next();
  const refreshOptions = getSessionRefreshOptions(request.cookies);

  if (refreshOptions) {
    const { headers, status } = await webRefresh(refreshOptions);

    if (status === 204) {
      for (const header of headers.getSetCookie()) {
        const { name, value, ...attributes } = parseSetCookie(header);

        response.cookies.set(name, value ?? "", attributes);
      }
    }
  }

  return response;
};

// В обход Proxy идут /_next и пути с точкой в первом сегменте, включая вложенные пути.
export const config = {
  matcher: "/((?!_next(?:/|$)|[^/]*\\.).*)",
};
