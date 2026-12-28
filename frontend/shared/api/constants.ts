export const ApiCookie = {
  accessToken: {
    name: "access-token",
    security: "accessCookieAuth",
  },
  accessTokenExpiredAt: {
    name: "access-token-expired-at",
  },
  refreshToken: {
    name: "refresh-token",
    security: "refreshCookieAuth",
  },
} as const;
