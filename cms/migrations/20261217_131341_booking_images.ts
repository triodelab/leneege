import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "behandling_kropsterapi" ADD COLUMN "cta_image_id" integer;
  ALTER TABLE "behandling_traumeterapi" ADD COLUMN "cta_image_id" integer;
  ALTER TABLE "behandling_se_terapi" ADD COLUMN "cta_image_id" integer;
  ALTER TABLE "behandling_smertebehandling" ADD COLUMN "cta_image_id" integer;
  ALTER TABLE "behandling_ptsd_behandling" ADD COLUMN "cta_image_id" integer;
  ALTER TABLE "behandling_kropsterapi" ADD CONSTRAINT "behandling_kropsterapi_cta_image_id_media_id_fk" FOREIGN KEY ("cta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "behandling_traumeterapi" ADD CONSTRAINT "behandling_traumeterapi_cta_image_id_media_id_fk" FOREIGN KEY ("cta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "behandling_se_terapi" ADD CONSTRAINT "behandling_se_terapi_cta_image_id_media_id_fk" FOREIGN KEY ("cta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "behandling_smertebehandling" ADD CONSTRAINT "behandling_smertebehandling_cta_image_id_media_id_fk" FOREIGN KEY ("cta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "behandling_ptsd_behandling" ADD CONSTRAINT "behandling_ptsd_behandling_cta_image_id_media_id_fk" FOREIGN KEY ("cta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "behandling_kropsterapi_cta_image_idx" ON "behandling_kropsterapi" USING btree ("cta_image_id");
  CREATE INDEX "behandling_traumeterapi_cta_image_idx" ON "behandling_traumeterapi" USING btree ("cta_image_id");
  CREATE INDEX "behandling_se_terapi_cta_image_idx" ON "behandling_se_terapi" USING btree ("cta_image_id");
  CREATE INDEX "behandling_smertebehandling_cta_image_idx" ON "behandling_smertebehandling" USING btree ("cta_image_id");
  CREATE INDEX "behandling_ptsd_behandling_cta_image_idx" ON "behandling_ptsd_behandling" USING btree ("cta_image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "behandling_kropsterapi" DROP CONSTRAINT "behandling_kropsterapi_cta_image_id_media_id_fk";

  ALTER TABLE "behandling_traumeterapi" DROP CONSTRAINT "behandling_traumeterapi_cta_image_id_media_id_fk";

  ALTER TABLE "behandling_se_terapi" DROP CONSTRAINT "behandling_se_terapi_cta_image_id_media_id_fk";

  ALTER TABLE "behandling_smertebehandling" DROP CONSTRAINT "behandling_smertebehandling_cta_image_id_media_id_fk";

  ALTER TABLE "behandling_ptsd_behandling" DROP CONSTRAINT "behandling_ptsd_behandling_cta_image_id_media_id_fk";

  DROP INDEX "behandling_kropsterapi_cta_image_idx";
  DROP INDEX "behandling_traumeterapi_cta_image_idx";
  DROP INDEX "behandling_se_terapi_cta_image_idx";
  DROP INDEX "behandling_smertebehandling_cta_image_idx";
  DROP INDEX "behandling_ptsd_behandling_cta_image_idx";
  ALTER TABLE "behandling_kropsterapi" DROP COLUMN "cta_image_id";
  ALTER TABLE "behandling_traumeterapi" DROP COLUMN "cta_image_id";
  ALTER TABLE "behandling_se_terapi" DROP COLUMN "cta_image_id";
  ALTER TABLE "behandling_smertebehandling" DROP COLUMN "cta_image_id";
  ALTER TABLE "behandling_ptsd_behandling" DROP COLUMN "cta_image_id";`)
}
