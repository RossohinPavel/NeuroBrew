"use client";

import { createContext, useContext, use } from "react";
import type { SessionPayload } from "./types";
import type { ReactNode } from "react";


const AuthContext = createContext<Promise<SessionPayload | undefined> | undefined>(undefined);

/** Передаёт ожидаемые данные пользователя дочерним компонентам. */
export function AuthProvider({
  children,
  userPromise,
}: {
  userPromise: Promise<SessionPayload | undefined>;
  children: ReactNode;
}) {
  return (
    <AuthContext.Provider value={userPromise}>
      {children}
    </AuthContext.Provider>
  );
}

/** Возвращает пользователя из ближайшего провайдера авторизации. */
export function useAuth() {
  const promise = useContext(AuthContext);

  if (promise === undefined) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return use(promise);
}
