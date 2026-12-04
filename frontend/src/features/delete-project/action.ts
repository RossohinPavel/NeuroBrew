"use server";

import { revalidateTag } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import * as session from "@/entities/session";
import { deleteProject } from "@/shared/api/generated/endpoints";
import type { ActionResponse } from "@/shared/types/server-action";
import type { DeleteProjectRequest } from "@shared/contracts";


/** Удаляет проект текущего пользователя и обновляет связанные списки. */
export const deleteProjectAction = async (
  formData: DeleteProjectRequest,
): ActionResponse<undefined> => {
  const cookieStore = await cookies();
  const payload = session.getPayload(cookieStore);
  const apiOptions = session.getApiOption(cookieStore);

  if (payload === undefined || apiOptions === undefined) {
    redirect("/app/login");
  }

  const result = await deleteProject(formData, apiOptions);

  if (result.status === 204) {
    revalidateTag(`project:${payload.username}:${formData.name}`, { expire: 0 });
    revalidateTag(`projects:${payload.username}`, { expire: 0 });
    revalidateTag("my-projects", { expire: 0 });

    return { success: true, data: undefined };
  }

  if (result.status === 400 || result.status === 404) {
    return {
      success: false,
      error: { message: result.data.message ?? "Не удалось удалить проект." },
    };
  }

  if (result.status === 401) {
    redirect("/app/login");
  }

  throw new Error(`Failed to delete project: ${result.status}`);
};
