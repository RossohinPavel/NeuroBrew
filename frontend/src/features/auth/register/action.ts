"use server";

import { cookies } from "next/headers";
import * as session from "@/entities/session";
import { login, register } from "@/shared/api/generated/endpoints";
import type { ActionResponse } from "@/shared/types/server-action";
import type { RegisterRequest } from "@shared/contracts";


/** Создает пользователя и завершает его аутентификацию. */
export const registerAction = async (formData: RegisterRequest): ActionResponse => {
  const registration = await register(formData);

  if (registration.status === 201) {
    const result = await login({ email: formData.email, password: formData.password });

    if (result.status === 200) {
      const cookieStore = await cookies();
      session.set(cookieStore, result.data);

      return { success: true, data: true };
    }
  }

  throw new Error("Failed to register");
};
