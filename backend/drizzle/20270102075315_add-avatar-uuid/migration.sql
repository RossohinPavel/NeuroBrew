ALTER TABLE "profile"."avatar" ADD COLUMN "uuid" uuid;--> statement-breakpoint
CREATE UNIQUE INDEX "avatar_uuid_unique" ON "profile"."avatar" ("uuid");