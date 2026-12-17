import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "om_mig" (
   "id" serial PRIMARY KEY NOT NULL,
   "about_introduction" jsonb,
   "updated_at" timestamp(3) with time zone,
   "created_at" timestamp(3) with time zone
  );

  ALTER TABLE "forside_introduktion" ADD COLUMN "manuvision_title" jsonb;
  ALTER TABLE "forside_introduktion" ADD COLUMN "manuvision_body" jsonb;
  ALTER TABLE "forside_introduktion" ADD COLUMN "manuvision_link_label" varchar DEFAULT 'Læs mere om forskningen →';
  ALTER TABLE "forside_introduktion" ADD COLUMN "manuvision_link_url" varchar DEFAULT '/ydelser/ptsd-behandling/';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "om_mig" CASCADE;
  ALTER TABLE "forside_introduktion" DROP COLUMN "manuvision_title";
  ALTER TABLE "forside_introduktion" DROP COLUMN "manuvision_body";
  ALTER TABLE "forside_introduktion" DROP COLUMN "manuvision_link_label";
  ALTER TABLE "forside_introduktion" DROP COLUMN "manuvision_link_url";`)
}
