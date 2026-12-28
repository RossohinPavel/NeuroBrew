import { ApiCookie } from "#shared/api/constants";
import { unixSecondsToDate } from "#shared/utils/date";


export default defineEventHandler((event) => {
  const cookies = event.context.cookies ?? {};

  event.context.auth = {
    isAuthenticated: (
      Object.hasOwn(cookies, ApiCookie.accessToken.name)
      || Object.hasOwn(cookies, ApiCookie.refreshToken.name)
    ),
    accessTokenExpiredAt: unixSecondsToDate(cookies[ApiCookie.accessTokenExpiredAt.name]),
  };
});
