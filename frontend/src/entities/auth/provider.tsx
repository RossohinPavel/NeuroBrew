"use client";

import { createContext, use, useCallback, useMemo, useRef, useState } from "react";
import { webRefresh } from "@/shared/api/generated/endpoints/auth/auth";
import type { WebRefresh200 } from "@/shared/api/generated/models";
import { SESSION_HINT_COOKIE } from "./cookies";
import type { ReactNode } from "react";


type Token = Omit<WebRefresh200, "expiresIn"> & {
  expiresIn: Date;
};

type AuthContextValue = {
  hasSession: boolean;
  getToken: () => Promise<string | undefined>;
  setToken: (token: WebRefresh200) => void;
  clearToken: () => void;
};

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({
  hasSessionPromise,
  children,
}: {
  hasSessionPromise: Promise<boolean>;
  children: ReactNode;
}) {
  const [hasSession, setHasSession] = useState(use(hasSessionPromise));
  const tokenRef = useRef<Token | undefined>(undefined);
  const refreshPromiseRef = useRef<Promise<string | undefined> | undefined>(undefined);

  const setToken = useCallback((token: WebRefresh200) => {
    tokenRef.current = {
      ...token,
      expiresIn: new Date(Date.now() + (token.expiresIn - 10) * 1000),
    };

    document.cookie = `${SESSION_HINT_COOKIE}=1; Path=/; SameSite=Lax`;
    setHasSession(true);
  }, []);

  const clearToken = useCallback(() => {
    tokenRef.current = undefined;

    document.cookie = `${SESSION_HINT_COOKIE}=; Path=/; Max-Age=0; SameSite=Lax`;
    setHasSession(false);
  }, []);

  const getToken = useCallback(async () => {
    const token = tokenRef.current;

    if (token && token.expiresIn.getTime() > Date.now()) {
      return `${token.tokenType} ${token.accessToken}`;
    }

    refreshPromiseRef.current ??= webRefresh({ credentials: "include" })
      .then(({ data }) => {
        setToken(data);
        return `${data.tokenType} ${data.accessToken}`;
      })
      .catch(() => {
        clearToken();
        return undefined;
      })
      .finally(() => {
        refreshPromiseRef.current = undefined;
      });

    return refreshPromiseRef.current;
  }, [setToken, clearToken]);

  const value = useMemo(() => ({
    hasSession,
    getToken,
    setToken,
    clearToken,
  }), [hasSession, getToken, setToken, clearToken]);

  return (
    <AuthContext value={value}>
      {children}
    </AuthContext>
  );
}
