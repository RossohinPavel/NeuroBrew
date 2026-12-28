import "h3";


declare module "h3" {
  interface H3EventContext {
    auth?: {
      isAuthenticated: boolean;
      accessTokenExpiredAt: Date | undefined;
      refreshPromise?: Promise<void>;
    };
    cookies?: Record<string, string>;
  }
}
