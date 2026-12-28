export default defineEventHandler((event) => {
  const cookies = parseCookies(event);

  event.context.isAuthenticated =
    Object.hasOwn(cookies, "access-token") 
    || Object.hasOwn(cookies, "refresh-token");
});
