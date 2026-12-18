"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import * as session from "@/entities/session";
import { changePassword } from "@/shared/api/generated/endpoints";
import type { ActionResponse } from "@/shared/types/server-action";
import type { ChangePasswordRequest } from "@shared/contracts";


/** Изменяет пароль текущего пользователя и завершает его сессию. */
export const changePasswordAction = async (
  formData: ChangePasswordRequest,
): ActionResponse => {
  const cookieStore = await cookies();
  const apiOptions = session.getApiOptions(cookieStore);

  if (apiOptions === undefined) {
    redirect("/app/login");
  }

  const result = await changePassword(formData, apiOptions);

  if (result.status === 204) {
    session.clear(cookieStore);
    redirect("/app/login");
  }

  throw new Error(`Failed to change password: ${result.status}`);
};
