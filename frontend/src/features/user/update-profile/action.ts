"use server";

import type { GetProfile200 } from "@/shared/api/generated/models";


/** Выводит присланные значения профиля в лог сервера. */
export const updateUserProfileAction = async (
  formData: Omit<GetProfile200, "userId">,
) => {
  console.log(formData);
};
