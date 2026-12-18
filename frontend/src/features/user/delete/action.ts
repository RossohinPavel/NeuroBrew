"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import * as session from "@/entities/session";
import { deleteUser } from "@/shared/api/generated/endpoints";


/** Удаляет аккаунт текущего пользователя. */
export async function deleteUserAction() {
  const cookieStore = await cookies();
  const apiOptions = session.getApiOptions(cookieStore);

  if (apiOptions === undefined) {
    redirect("/app/login");
  }

  const result = await deleteUser(apiOptions);

  if (result.status === 204 || result.status === 404) {
    session.clear(cookieStore);

    redirect("/");
  }

  throw new Error(`Failed to delete user: ${result.status}`);
}
