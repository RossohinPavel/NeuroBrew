"use client";

import { useCallback, useContext } from "react";
import { AuthContext } from "./provider";


export const useAuth = () => {
  const auth = useContext(AuthContext);

  if (auth === undefined) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return auth;
};

export const useAuthFetch = () => {
  const { getToken } = useAuth();

  return useCallback<typeof fetch>(
    async (input, init) => {
      const authorization = await getToken();
      let requestInit = init;

      if (authorization !== undefined) {
        const headers = new Headers(init?.headers);
        headers.set("Authorization", authorization);

        requestInit = {
          ...init,
          headers,
        };
      }

      return fetch(input, requestInit);
    },
    [getToken],
  );
};
