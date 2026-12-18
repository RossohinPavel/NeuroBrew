"use server";

import { refresh } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import * as session from "@/entities/session";
import { changeUsername } from "@/shared/api/generated/endpoints";
import type { ActionResponse } from "@/shared/types/server-action";
import type { ChangeUsernameRequest } from "@shared/contracts";


/** Изменяет username текущего пользователя и обновляет данные в интерфейсе. */
export const changeUsernameAction = async (
  formData: ChangeUsernameRequest,
): ActionResponse<{ username: string }> => {
  const cookieStore = await cookies();
  const apiOptions = session.getApiOptions(cookieStore);

  if (apiOptions === undefined) {
    redirect("/app/login");
  }

  const result = await changeUsername(formData, apiOptions);

  if (result.status === 204) {
    refresh();

    return { success: true, data: { username: formData.username } };
  }

  throw new Error(`Failed to change username: ${result.status}`);
};
