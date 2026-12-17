import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "side_ydelser" ADD COLUMN "hero_title" varchar;
  ALTER TABLE "side_ydelser" ADD COLUMN "hero_image_id" integer;
  ALTER TABLE "side_kontakt" ADD COLUMN "hero_title" varchar;
  ALTER TABLE "side_kontakt" ADD COLUMN "hero_image_id" integer;
  ALTER TABLE "side_privatliv" ADD COLUMN "hero_image_id" integer;
  ALTER TABLE "om_mig" ADD COLUMN "hero_title" varchar;
  ALTER TABLE "om_mig" ADD COLUMN "hero_image_id" integer;
  ALTER TABLE "om_mig" ADD COLUMN "about_cv_image_id" integer;
  ALTER TABLE "priser" ADD COLUMN "hero_title" varchar;
  ALTER TABLE "priser" ADD COLUMN "hero_image_id" integer;
  ALTER TABLE "side_ydelser" ADD CONSTRAINT "side_ydelser_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "side_kontakt" ADD CONSTRAINT "side_kontakt_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "side_privatliv" ADD CONSTRAINT "side_privatliv_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "om_mig" ADD CONSTRAINT "om_mig_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "om_mig" ADD CONSTRAINT "om_mig_about_cv_image_id_media_id_fk" FOREIGN KEY ("about_cv_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "priser" ADD CONSTRAINT "priser_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "side_ydelser_hero_image_idx" ON "side_ydelser" USING btree ("hero_image_id");
  CREATE INDEX "side_kontakt_hero_image_idx" ON "side_kontakt" USING btree ("hero_image_id");
  CREATE INDEX "side_privatliv_hero_image_idx" ON "side_privatliv" USING btree ("hero_image_id");
  CREATE INDEX "om_mig_hero_image_idx" ON "om_mig" USING btree ("hero_image_id");
  CREATE INDEX "om_mig_about_cv_image_idx" ON "om_mig" USING btree ("about_cv_image_id");
  CREATE INDEX "priser_hero_image_idx" ON "priser" USING btree ("hero_image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "side_ydelser" DROP CONSTRAINT "side_ydelser_hero_image_id_media_id_fk";

  ALTER TABLE "side_kontakt" DROP CONSTRAINT "side_kontakt_hero_image_id_media_id_fk";

  ALTER TABLE "side_privatliv" DROP CONSTRAINT "side_privatliv_hero_image_id_media_id_fk";

  ALTER TABLE "om_mig" DROP CONSTRAINT "om_mig_hero_image_id_media_id_fk";

  ALTER TABLE "om_mig" DROP CONSTRAINT "om_mig_about_cv_image_id_media_id_fk";

  ALTER TABLE "priser" DROP CONSTRAINT "priser_hero_image_id_media_id_fk";

  DROP INDEX "side_ydelser_hero_image_idx";
  DROP INDEX "side_kontakt_hero_image_idx";
  DROP INDEX "side_privatliv_hero_image_idx";
  DROP INDEX "om_mig_hero_image_idx";
  DROP INDEX "om_mig_about_cv_image_idx";
  DROP INDEX "priser_hero_image_idx";
  ALTER TABLE "side_ydelser" DROP COLUMN "hero_title";
  ALTER TABLE "side_ydelser" DROP COLUMN "hero_image_id";
  ALTER TABLE "side_kontakt" DROP COLUMN "hero_title";
  ALTER TABLE "side_kontakt" DROP COLUMN "hero_image_id";
  ALTER TABLE "side_privatliv" DROP COLUMN "hero_image_id";
  ALTER TABLE "om_mig" DROP COLUMN "hero_title";
  ALTER TABLE "om_mig" DROP COLUMN "hero_image_id";
  ALTER TABLE "om_mig" DROP COLUMN "about_cv_image_id";
  ALTER TABLE "priser" DROP COLUMN "hero_title";
  ALTER TABLE "priser" DROP COLUMN "hero_image_id";`)
}
