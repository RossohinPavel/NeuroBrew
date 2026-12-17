"use client";

import { useCurrentUser } from "@/entities/current-user/provider";
import { AuthenticatedNavigation } from "./auth";
import { UnauthenticatedNavigation } from "./unauth";


/** Выбирает навигацию по данным текущего пользователя. */
export function Navigation() {
  const user = useCurrentUser();

  if (user !== undefined) {
    return <AuthenticatedNavigation username={user.username} />;
  }

  return <UnauthenticatedNavigation />;
}
