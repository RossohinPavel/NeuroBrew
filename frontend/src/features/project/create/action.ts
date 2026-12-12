"use server";

import { revalidateTag } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import * as session from "@/entities/session";
import { createProject } from "@/shared/api/generated/endpoints";
import type { ActionResponse } from "@/shared/types/server-action";
import type { CreateProjectRequest } from "@shared/contracts";


/** Создает проект для текущего пользователя и возвращает имя его профиля. */
export const createProjectAction = async (
  formData: CreateProjectRequest,
): ActionResponse<{ username: string }> => {
  const cookieStore = await cookies();
  const payload = session.getPayload(cookieStore);
  const apiOptions = session.getApiOption(cookieStore);

  if (payload === undefined || apiOptions === undefined) {
    redirect("/app/login");
  }

  const result = await createProject(formData, apiOptions);

  if (result.status === 201) {
    revalidateTag(`projects:${payload.username}`, { expire: 0 });
    revalidateTag("my-projects", { expire: 0 });

    return { success: true, data: { username: payload.username } };
  }

  if (result.status === 400 || result.status === 409) {
    return {
      success: false,
      error: { message: result.data.message ?? "Не удалось создать проект." },
    };
  }

  if (result.status === 401) {
    redirect("/app/login");
  }

  throw new Error(`Failed to create project: ${result.status}`);
};
