"use client";

import { useAuth } from "@/entities/auth";
import { AuthenticatedNavigation } from "./auth";
import { UnauthenticatedNavigation } from "./unauth";


/** Выбирает навигацию по состоянию сессии. */
export function Navigation() {
  const { hasSession } = useAuth();
  const className = "h-9 min-w-44 justify-end";

  if (hasSession) {
    return <AuthenticatedNavigation className={className} />;
  }

  return <UnauthenticatedNavigation className={className} />;
}
