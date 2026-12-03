"use client";

import { createContext, useContext, use } from "react";
import type { ReactNode } from "react";


type User = {
  userId: number;
  username: string;
};

const AuthContext = createContext<Promise<User | undefined> | undefined>(undefined);

/** Передаёт ожидаемые данные пользователя дочерним компонентам. */
export function AuthProvider({
  children,
  userPromise,
}: {
  children: ReactNode;
  userPromise: Promise<User | undefined>;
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
    throw new Error("AuthProvider is missing");
  }

  return use(promise);
}
