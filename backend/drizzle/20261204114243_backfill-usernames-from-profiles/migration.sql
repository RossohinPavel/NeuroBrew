-- Copy usernames from profiles to their corresponding user records.
UPDATE "users"."users" AS "user"
SET "username" = "profile"."username"
FROM "users"."profile" AS "profile"
WHERE "user"."id" = "profile"."user_id";
