import { type NextRequest, NextResponse } from "next/server";
import * as session from "@/entities/session";


/** Согласует состояние cookie сессии перед продолжением запроса. */
export const proxy = async (request: NextRequest) => {
  const response = NextResponse.next();

  if (session.needsRefresh(request.cookies)) {
    await session.refresh(request.cookies, response.cookies);
  } else if (!session.has(request.cookies)) {
    session.clear(response.cookies);
  }

  return response;
};
