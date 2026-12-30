import "server-only";

import * as v from "valibot";


const EnvSchema = v.object({
  NODE_ENV: v.picklist(["development", "production", "test"]),
  NEXT_PUBLIC_BACKEND_URL: v.pipe(
    v.string(),
    v.url(),
  ),
  BACKEND_ORIGIN: v.pipe(
    v.string(),
    v.url(),
  ),
});

export const ENV = v.parse(EnvSchema, process.env);
