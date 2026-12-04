ALTER TABLE "users"."users" ADD COLUMN "username" varchar(64);--> statement-breakpoint
ALTER TABLE "users"."users" ADD CONSTRAINT "users_username_key" UNIQUE("username");