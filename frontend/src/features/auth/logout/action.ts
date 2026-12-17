"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import * as session from "@/entities/session";
import { logout } from "@/shared/api/generated/endpoints";


/** Отзывает сессию в API при наличии токена и очищает локальные cookie. */
export const logoutAction = async () => {
  const cookieStore = await cookies();
  const options = session.getApiOptions(cookieStore);

  if (options !== undefined) {
    await logout(options);
  }

  session.clear(cookieStore);
  redirect("/");
};
