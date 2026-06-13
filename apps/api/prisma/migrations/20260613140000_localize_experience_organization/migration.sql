ALTER TABLE "Experience"
  ALTER COLUMN "organization" TYPE JSONB
  USING json_build_object('uk', "organization", 'en', "organization");
