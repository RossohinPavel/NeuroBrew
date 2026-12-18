"use server";

import { refresh } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getApiOptions } from "@/entities/session";
import { deleteAvatar, putAvatar } from "@/shared/api/generated/endpoints";


export const uploadAvatarAction = async (formData: FormData) => {
  const cookieStore = await cookies();
  const apiOptions = getApiOptions(cookieStore);

  if (apiOptions === undefined) {
    redirect("/app/login");
  }

  const file = formData.get("file");

  if (!(file instanceof File) || file.size === 0) {
    throw new Error("Avatar file is required");
  }

  const result = await putAvatar({ file }, apiOptions);

  if (result.status === 204) {
    refresh();
    return;
  }

  throw new Error(`Failed to update avatar: ${result.status}`);
};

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
