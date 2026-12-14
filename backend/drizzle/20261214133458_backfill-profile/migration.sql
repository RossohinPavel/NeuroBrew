INSERT INTO "profile"."profile" ("user_id", "name", "bio", "location")
SELECT "user_id", "name", "bio", "location"
FROM "users"."profile";
