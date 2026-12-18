"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getApiOptions } from "@/entities/session";
import { patchProfile } from "@/shared/api/generated/endpoints";
import type { GetProfile200 } from "@/shared/api/generated/models";


/** Обновляет профиль текущего пользователя и возвращает сохранённые значения. */
export const updateUserProfileAction = async (
  formData: Omit<GetProfile200, "userId">,
) => {
  const cookieStore = await cookies();
  const apiOptions = getApiOptions(cookieStore);

  if (apiOptions === undefined) {
    redirect("/app/login");
  }

  const result = await patchProfile(formData, apiOptions);

  if (result.status === 200) {
    return result.data;
  }

  throw new Error(`Failed to update profile: ${result.status}`);
};
