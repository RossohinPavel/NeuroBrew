export const useIsAuthenticated = () =>
  useState(
    "isAuthenticated",
    () => useRequestEvent()?.context.auth?.isAuthenticated ?? false,
  );
