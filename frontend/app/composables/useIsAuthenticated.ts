export const useIsAuthenticated = () =>
  useState(
    "isAuthenticated",
    () => useRequestEvent()?.context.isAuthenticated ?? false,
  );
