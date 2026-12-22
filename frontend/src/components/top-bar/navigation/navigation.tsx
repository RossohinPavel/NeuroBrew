"use client";

import { useAuth } from "@/entities/auth";
import { AuthenticatedNavigation } from "./auth";
import { UnauthenticatedNavigation } from "./unauth";


/** Выбирает навигацию по состоянию сессии. */
export function Navigation() {
  const { hasSession } = useAuth();

  if (hasSession) {
    return <AuthenticatedNavigation />;
  }

  return <UnauthenticatedNavigation />;
}
