import { revalidateTag } from "next/cache";
import * as v from "valibot";
import { RevalidateRequestSchema } from "./schema";


/** Проверяет теги и ревалидирует серверный кеш. */
export const POST = async (request: Request) => {
  try {
    const body: unknown = await request.json();
    const data = v.parse(RevalidateRequestSchema, body);

    data.tags.forEach((tag) => revalidateTag(tag, { expire: 0 }));

    return new Response(null, { status: 204 });
  } catch {
    return new Response(null, { status: 400 });
  }
};
