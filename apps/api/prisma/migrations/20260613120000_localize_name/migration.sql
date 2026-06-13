ALTER TABLE "SiteSettings"
  ALTER COLUMN "name" TYPE JSONB
  USING json_build_object('uk', "name", 'en', "name");
