"use server";

import { revalidateTag } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import * as session from "@/entities/session";
import { createFile } from "@/shared/api/generated/endpoints";
import type { ActionResponse } from "@/shared/types/server-action";
import type { CreateFileRequest } from "@shared/contracts";


/** Создает файл в проекте текущего пользователя и обновляет список файлов. */
export const newFileAction = async (
  formData: CreateFileRequest,
): ActionResponse => {
  const cookieStore = await cookies();
  const payload = session.getPayload(cookieStore);
  const apiOptions = session.getApiOption(cookieStore);

  if (payload === undefined || apiOptions === undefined) {
    redirect("/app/login");
  }

  const result = await createFile(formData, apiOptions);

  if (result.status === 201) {
    revalidateTag(`files:${payload.username}:${formData.projectName}`, { expire: 0 });

    return { success: true, data: result.data };
  }

  if (result.status === 400 || result.status === 404 || result.status === 409) {
    return {
      success: false,
      error: { message: result.data.message ?? "Не удалось создать файл." },
    };
  }

  if (result.status === 401) {
    redirect("/app/login");
  }

  throw new Error(`Failed to create file: ${result.status}`);
};
