import * as v from "valibot";


// При появлении приватных настроек енв конфиг следует разделить на 2 части. 
// `env/public.ts` будет содержать доступные клиенту значения.
// `env/server.ts` с обазательным флагом `server only` содержит приватные значения.
const EnvSchema = v.object({
  NODE_ENV: v.picklist(["development", "production", "test"]),
  BACKEND_URL: v.optional(v.pipe(
    v.string(),
    v.url(),
  )),
  NEXT_PUBLIC_BACKEND_URL: v.pipe(
    v.string(),
    v.url(),
  ),
});

/** Содержит проверенные переменные серверного окружения. */
export const ENV = v.parse(EnvSchema, process.env);
