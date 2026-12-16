INSERT INTO "profile"."avatar" ("user_id")
SELECT "user_id"
FROM "profile"."profile"
ON CONFLICT ("user_id") DO NOTHING;
