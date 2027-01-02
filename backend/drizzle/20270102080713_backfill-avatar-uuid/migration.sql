UPDATE "profile"."avatar"
SET "uuid" = gen_random_uuid()
WHERE "data" IS NOT NULL
  AND "uuid" IS NULL;
