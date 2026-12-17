"use client";

import { createContext, useContext, use } from "react";
import type { GetUser200 } from "@/shared/api/generated/models";
import type { ReactNode } from "react";


const CurrentUserContext = createContext<Promise<GetUser200 | undefined> | undefined>(undefined);

/** Передаёт дочерним компонентам промис с данными текущего пользователя. */
export function CurrentUserProvider({
  userPromise,
  children,
}: {
  userPromise: Promise<GetUser200 | undefined>;
  children: ReactNode;
}) {
  return (
    <CurrentUserContext.Provider value={userPromise}>
      {children}
    </CurrentUserContext.Provider>
  );
}

/** Возвращает данные текущего пользователя из ближайшего провайдера. */
export function useCurrentUser() {
  const promise = useContext(CurrentUserContext);

  if (promise === undefined) {
    throw new Error("useCurrentUser must be used within CurrentUserProvider");
  }

  return use(promise);
}
