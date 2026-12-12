"use server";

import { refresh } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import * as session from "@/entities/session";
import { changeUsername } from "@/shared/api/generated/endpoints";
import type { ActionResponse } from "@/shared/types/server-action";
import type { ChangeUsernameRequest } from "@shared/contracts";


/** Изменяет username текущего пользователя и обновляет данные сессии. */
export const changeUsernameAction = async (
  formData: ChangeUsernameRequest,
): ActionResponse<{ username: string }> => {
  const cookieStore = await cookies();
  const payload = session.getPayload(cookieStore);
  const apiOptions = session.getApiOption(cookieStore);

  if (payload === undefined || apiOptions === undefined) {
    redirect("/app/login");
  }

  const result = await changeUsername(formData, apiOptions);

  if (result.status === 200) {
    session.setPayload(cookieStore, {
      id: result.data.id,
      username: result.data.username,
    });
    refresh();

    return { success: true, data: { username: result.data.username } };
  }

  throw new Error(`Failed to change username: ${result.status}`);
};
