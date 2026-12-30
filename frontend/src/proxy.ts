import { NextResponse, type NextRequest } from "next/server";
import { rotateSessionTokens } from "@/entities/session";


export const proxy = async (request: NextRequest) => {
  const response = NextResponse.next();

  await rotateSessionTokens(request.cookies, response.cookies);

  return response;
};
