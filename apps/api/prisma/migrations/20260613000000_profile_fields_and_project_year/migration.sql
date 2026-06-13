-- AlterTable
ALTER TABLE "SiteSettings" ADD COLUMN     "nick" TEXT NOT NULL DEFAULT '',
ADD COLUMN     "role" JSONB,
ADD COLUMN     "badges" JSONB NOT NULL DEFAULT '[]',
ADD COLUMN     "stats" JSONB NOT NULL DEFAULT '[]',
ADD COLUMN     "location" JSONB;

-- AlterTable
ALTER TABLE "Project" ADD COLUMN     "year" TEXT NOT NULL DEFAULT '';
