ALTER TABLE "users"."profile" RENAME COLUMN "username" TO "name";--> statement-breakpoint
ALTER TABLE "users"."profile" DROP CONSTRAINT "profile_username_key";--> statement-breakpoint
ALTER TABLE "users"."profile" ADD COLUMN "bio" varchar(1024);--> statement-breakpoint
ALTER TABLE "users"."profile" ADD COLUMN "location" varchar(255);--> statement-breakpoint
ALTER TABLE "users"."profile" ALTER COLUMN "name" DROP NOT NULL;