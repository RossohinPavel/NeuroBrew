"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import * as session from "@/entities/session";
import { changeEmail } from "@/shared/api/generated/endpoints";
import type { ActionResponse } from "@/shared/types/server-action";
import type { ChangeEmailRequest } from "@shared/contracts";


/** Изменяет email текущего пользователя. */
export const changeEmailAction = async (
  formData: ChangeEmailRequest,
): ActionResponse<{ email: string }> => {
  const cookieStore = await cookies();
  const apiOptions = session.getApiOptions(cookieStore);

  if (apiOptions === undefined) {
    redirect("/app/login");
  }

  const result = await changeEmail(formData, apiOptions);

  if (result.status === 204) {
    return { success: true, data: { email: formData.email } };
  }

  throw new Error(`Failed to change email: ${result.status}`);
};
