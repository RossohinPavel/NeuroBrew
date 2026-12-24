UPDATE "users"."auth_session"
SET
	"revoked_at" = COALESCE("revoked_at", CURRENT_TIMESTAMP),
	"refresh_token_hash" = 'legacy:' || "id"::text
WHERE "refresh_token_hash" IS NULL;
