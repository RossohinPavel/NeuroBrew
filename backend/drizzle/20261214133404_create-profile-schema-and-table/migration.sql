CREATE SCHEMA "profile";
--> statement-breakpoint
CREATE TABLE "profile"."profile" (
	"user_id" integer PRIMARY KEY,
	"name" varchar(64),
	"bio" varchar(1024),
	"location" varchar(255)
);
--> statement-breakpoint
ALTER TABLE "profile"."profile" ADD CONSTRAINT "profile_user_id_users_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"."users"("id") ON DELETE CASCADE;