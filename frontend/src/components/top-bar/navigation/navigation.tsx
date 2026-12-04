"use client";

import { useAuth } from "@/entities/session/provider";
import { AuthenticatedNavigation } from "./auth";
import { UnauthenticatedNavigation } from "./unauth";


/** Выбирает навигацию по данным пользователя из контекста авторизации. */
export function Navigation() {
  const payload = useAuth();

  if (payload !== undefined) {
    return <AuthenticatedNavigation username={payload.username} />;
  }

  return <UnauthenticatedNavigation />;
}
