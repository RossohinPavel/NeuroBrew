export default defineEventHandler((event) => {
  event.context.cookies = parseCookies(event);
});
