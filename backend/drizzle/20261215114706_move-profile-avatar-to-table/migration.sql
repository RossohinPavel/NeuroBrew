CREATE TABLE "profile"."avatar" (
	"user_id" integer PRIMARY KEY,
	"data" bytea
);
--> statement-breakpoint
ALTER TABLE "profile"."profile" DROP COLUMN "avatar";--> statement-breakpoint
ALTER TABLE "profile"."avatar" ADD CONSTRAINT "avatar_user_id_profile_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "profile"."profile"("user_id") ON DELETE CASCADE;