"use server";

import { refresh } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getApiOptions } from "@/entities/session";
import { deleteAvatar } from "@/shared/api/generated/endpoints";


export const deleteAvatarAction = async () => {
  const cookieStore = await cookies();
  const apiOptions = getApiOptions(cookieStore);

  if (apiOptions === undefined) {
    redirect("/app/login");
  }

  const result = await deleteAvatar(apiOptions);

  if (result.status === 204) {
    refresh();
    return;
  }

  throw new Error(`Failed to delete avatar: ${result.status}`);
};
