import { useRequestEvent } from "#imports";


export function ensureServerSession(_baseURL: string) {
  const event = useRequestEvent();
  if (!event) {
    throw new Error("An incoming Nuxt request is required for an authenticated SSR API call");
  }

  const cookie = event.headers.get("cookie")
    ?.split(";")
    .map((cookie) => cookie.trim())
    .find((cookie) => cookie.startsWith("access-token="));

  return Promise.resolve(cookie);
}
