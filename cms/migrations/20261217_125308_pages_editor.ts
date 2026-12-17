import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "klinikker_indhold" (
   "id" serial PRIMARY KEY NOT NULL,
   "article_title" varchar,
   "article_body" jsonb,
   "updated_at" timestamp(3) with time zone,
   "created_at" timestamp(3) with time zone
  );

  CREATE TABLE "artikel_hvad_er_meningen_med_det_55dde2" (
   "id" serial PRIMARY KEY NOT NULL,
   "article_title" varchar,
   "article_body" jsonb,
   "article_excerpt" varchar,
   "featured_image_id" integer,
   "updated_at" timestamp(3) with time zone,
   "created_at" timestamp(3) with time zone
  );

  CREATE TABLE "artikel_hvad_nu_hvis_ikke_alt_de_1f5d28" (
   "id" serial PRIMARY KEY NOT NULL,
   "article_title" varchar,
   "article_body" jsonb,
   "article_excerpt" varchar,
   "featured_image_id" integer,
   "updated_at" timestamp(3) with time zone,
   "created_at" timestamp(3) with time zone
  );

  CREATE TABLE "artikel_hvem_gaar_til_kropsterap_ca5520" (
   "id" serial PRIMARY KEY NOT NULL,
   "article_title" varchar,
   "article_body" jsonb,
   "article_excerpt" varchar,
   "featured_image_id" integer,
   "updated_at" timestamp(3) with time zone,
   "created_at" timestamp(3) with time zone
  );

  CREATE TABLE "artikel_hvornaar_begynder_du_at_e48313" (
   "id" serial PRIMARY KEY NOT NULL,
   "article_title" varchar,
   "article_body" jsonb,
   "article_excerpt" varchar,
   "featured_image_id" integer,
   "updated_at" timestamp(3) with time zone,
   "created_at" timestamp(3) with time zone
  );

  CREATE TABLE "artikel_kropsterapi_som_i_terapi_ea38e8" (
   "id" serial PRIMARY KEY NOT NULL,
   "article_title" varchar,
   "article_body" jsonb,
   "article_excerpt" varchar,
   "featured_image_id" integer,
   "updated_at" timestamp(3) with time zone,
   "created_at" timestamp(3) with time zone
  );

  CREATE TABLE "artikel_om_at_passe_ind_763d50" (
   "id" serial PRIMARY KEY NOT NULL,
   "article_title" varchar,
   "article_body" jsonb,
   "article_excerpt" varchar,
   "featured_image_id" integer,
   "updated_at" timestamp(3) with time zone,
   "created_at" timestamp(3) with time zone
  );

  CREATE TABLE "artikel_se_hinanden_20b92b" (
   "id" serial PRIMARY KEY NOT NULL,
   "article_title" varchar,
   "article_body" jsonb,
   "article_excerpt" varchar,
   "featured_image_id" integer,
   "updated_at" timestamp(3) with time zone,
   "created_at" timestamp(3) with time zone
  );

  CREATE TABLE "artikel_stress_047ea7" (
   "id" serial PRIMARY KEY NOT NULL,
   "article_title" varchar,
   "article_body" jsonb,
   "article_excerpt" varchar,
   "featured_image_id" integer,
   "updated_at" timestamp(3) with time zone,
   "created_at" timestamp(3) with time zone
  );

  CREATE TABLE "artikel_vores_mentale_problemer_25610c" (
   "id" serial PRIMARY KEY NOT NULL,
   "article_title" varchar,
   "article_body" jsonb,
   "article_excerpt" varchar,
   "featured_image_id" integer,
   "updated_at" timestamp(3) with time zone,
   "created_at" timestamp(3) with time zone
  );

  ALTER TABLE "behandling_kropsterapi" ADD COLUMN "hero_title" varchar;
  ALTER TABLE "behandling_kropsterapi" ADD COLUMN "hero_image_id" integer;
  ALTER TABLE "behandling_kropsterapi" ADD COLUMN "cta_title" varchar;
  ALTER TABLE "behandling_kropsterapi" ADD COLUMN "cta_body" varchar;
  ALTER TABLE "behandling_kropsterapi" ADD COLUMN "cta_button" varchar;
  ALTER TABLE "behandling_kropsterapi" ADD COLUMN "cta_url" varchar;
  ALTER TABLE "behandling_traumeterapi" ADD COLUMN "hero_title" varchar;
  ALTER TABLE "behandling_traumeterapi" ADD COLUMN "hero_image_id" integer;
  ALTER TABLE "behandling_traumeterapi" ADD COLUMN "cta_title" varchar;
  ALTER TABLE "behandling_traumeterapi" ADD COLUMN "cta_body" varchar;
  ALTER TABLE "behandling_traumeterapi" ADD COLUMN "cta_button" varchar;
  ALTER TABLE "behandling_traumeterapi" ADD COLUMN "cta_url" varchar;
  ALTER TABLE "behandling_se_terapi" ADD COLUMN "hero_title" varchar;
  ALTER TABLE "behandling_se_terapi" ADD COLUMN "hero_image_id" integer;
  ALTER TABLE "behandling_se_terapi" ADD COLUMN "cta_title" varchar;
  ALTER TABLE "behandling_se_terapi" ADD COLUMN "cta_body" varchar;
  ALTER TABLE "behandling_se_terapi" ADD COLUMN "cta_button" varchar;
  ALTER TABLE "behandling_se_terapi" ADD COLUMN "cta_url" varchar;
  ALTER TABLE "behandling_smertebehandling" ADD COLUMN "hero_title" varchar;
  ALTER TABLE "behandling_smertebehandling" ADD COLUMN "hero_image_id" integer;
  ALTER TABLE "behandling_smertebehandling" ADD COLUMN "cta_title" varchar;
  ALTER TABLE "behandling_smertebehandling" ADD COLUMN "cta_body" varchar;
  ALTER TABLE "behandling_smertebehandling" ADD COLUMN "cta_button" varchar;
  ALTER TABLE "behandling_smertebehandling" ADD COLUMN "cta_url" varchar;
  ALTER TABLE "behandling_ptsd_behandling" ADD COLUMN "hero_title" varchar;
  ALTER TABLE "behandling_ptsd_behandling" ADD COLUMN "hero_image_id" integer;
  ALTER TABLE "behandling_ptsd_behandling" ADD COLUMN "cta_title" varchar;
  ALTER TABLE "behandling_ptsd_behandling" ADD COLUMN "cta_body" varchar;
  ALTER TABLE "behandling_ptsd_behandling" ADD COLUMN "cta_button" varchar;
  ALTER TABLE "behandling_ptsd_behandling" ADD COLUMN "cta_url" varchar;
  ALTER TABLE "behandling_egenterapi" ADD COLUMN "hero_title" varchar;
  ALTER TABLE "behandling_egenterapi" ADD COLUMN "cta_title" varchar;
  ALTER TABLE "behandling_egenterapi" ADD COLUMN "cta_body" varchar;
  ALTER TABLE "behandling_egenterapi" ADD COLUMN "cta_button" varchar;
  ALTER TABLE "behandling_egenterapi" ADD COLUMN "cta_url" varchar;
  ALTER TABLE "artikel_hvad_er_meningen_med_det_55dde2" ADD CONSTRAINT "artikel_hvad_er_meningen_med_det_55dde2_featured_im_d321e046_fk" FOREIGN KEY ("featured_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "artikel_hvad_nu_hvis_ikke_alt_de_1f5d28" ADD CONSTRAINT "artikel_hvad_nu_hvis_ikke_alt_de_1f5d28_featured_im_dcd21798_fk" FOREIGN KEY ("featured_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "artikel_hvem_gaar_til_kropsterap_ca5520" ADD CONSTRAINT "artikel_hvem_gaar_til_kropsterap_ca5520_featured_im_99fe8871_fk" FOREIGN KEY ("featured_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "artikel_hvornaar_begynder_du_at_e48313" ADD CONSTRAINT "artikel_hvornaar_begynder_du_at_e48313_featured_ima_9f80df3f_fk" FOREIGN KEY ("featured_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "artikel_kropsterapi_som_i_terapi_ea38e8" ADD CONSTRAINT "artikel_kropsterapi_som_i_terapi_ea38e8_featured_im_eed28793_fk" FOREIGN KEY ("featured_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "artikel_om_at_passe_ind_763d50" ADD CONSTRAINT "artikel_om_at_passe_ind_763d50_featured_image_id_media_id_fk" FOREIGN KEY ("featured_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "artikel_se_hinanden_20b92b" ADD CONSTRAINT "artikel_se_hinanden_20b92b_featured_image_id_media_id_fk" FOREIGN KEY ("featured_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "artikel_stress_047ea7" ADD CONSTRAINT "artikel_stress_047ea7_featured_image_id_media_id_fk" FOREIGN KEY ("featured_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "artikel_vores_mentale_problemer_25610c" ADD CONSTRAINT "artikel_vores_mentale_problemer_25610c_featured_ima_7b85cddf_fk" FOREIGN KEY ("featured_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "artikel_hvad_er_meningen_med_det_55dde2_featured_image_idx" ON "artikel_hvad_er_meningen_med_det_55dde2" USING btree ("featured_image_id");
  CREATE INDEX "artikel_hvad_nu_hvis_ikke_alt_de_1f5d28_featured_image_idx" ON "artikel_hvad_nu_hvis_ikke_alt_de_1f5d28" USING btree ("featured_image_id");
  CREATE INDEX "artikel_hvem_gaar_til_kropsterap_ca5520_featured_image_idx" ON "artikel_hvem_gaar_til_kropsterap_ca5520" USING btree ("featured_image_id");
  CREATE INDEX "artikel_hvornaar_begynder_du_at_e48313_featured_image_idx" ON "artikel_hvornaar_begynder_du_at_e48313" USING btree ("featured_image_id");
  CREATE INDEX "artikel_kropsterapi_som_i_terapi_ea38e8_featured_image_idx" ON "artikel_kropsterapi_som_i_terapi_ea38e8" USING btree ("featured_image_id");
  CREATE INDEX "artikel_om_at_passe_ind_763d50_featured_image_idx" ON "artikel_om_at_passe_ind_763d50" USING btree ("featured_image_id");
  CREATE INDEX "artikel_se_hinanden_20b92b_featured_image_idx" ON "artikel_se_hinanden_20b92b" USING btree ("featured_image_id");
  CREATE INDEX "artikel_stress_047ea7_featured_image_idx" ON "artikel_stress_047ea7" USING btree ("featured_image_id");
  CREATE INDEX "artikel_vores_mentale_problemer_25610c_featured_image_idx" ON "artikel_vores_mentale_problemer_25610c" USING btree ("featured_image_id");
  ALTER TABLE "behandling_kropsterapi" ADD CONSTRAINT "behandling_kropsterapi_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "behandling_traumeterapi" ADD CONSTRAINT "behandling_traumeterapi_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "behandling_se_terapi" ADD CONSTRAINT "behandling_se_terapi_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "behandling_smertebehandling" ADD CONSTRAINT "behandling_smertebehandling_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "behandling_ptsd_behandling" ADD CONSTRAINT "behandling_ptsd_behandling_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "behandling_kropsterapi_hero_image_idx" ON "behandling_kropsterapi" USING btree ("hero_image_id");
  CREATE INDEX "behandling_traumeterapi_hero_image_idx" ON "behandling_traumeterapi" USING btree ("hero_image_id");
  CREATE INDEX "behandling_se_terapi_hero_image_idx" ON "behandling_se_terapi" USING btree ("hero_image_id");
  CREATE INDEX "behandling_smertebehandling_hero_image_idx" ON "behandling_smertebehandling" USING btree ("hero_image_id");
  CREATE INDEX "behandling_ptsd_behandling_hero_image_idx" ON "behandling_ptsd_behandling" USING btree ("hero_image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "klinikker_indhold" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "artikel_hvad_er_meningen_med_det_55dde2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "artikel_hvad_nu_hvis_ikke_alt_de_1f5d28" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "artikel_hvem_gaar_til_kropsterap_ca5520" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "artikel_hvornaar_begynder_du_at_e48313" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "artikel_kropsterapi_som_i_terapi_ea38e8" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "artikel_om_at_passe_ind_763d50" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "artikel_se_hinanden_20b92b" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "artikel_stress_047ea7" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "artikel_vores_mentale_problemer_25610c" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "klinikker_indhold" CASCADE;
  DROP TABLE "artikel_hvad_er_meningen_med_det_55dde2" CASCADE;
  DROP TABLE "artikel_hvad_nu_hvis_ikke_alt_de_1f5d28" CASCADE;
  DROP TABLE "artikel_hvem_gaar_til_kropsterap_ca5520" CASCADE;
  DROP TABLE "artikel_hvornaar_begynder_du_at_e48313" CASCADE;
  DROP TABLE "artikel_kropsterapi_som_i_terapi_ea38e8" CASCADE;
  DROP TABLE "artikel_om_at_passe_ind_763d50" CASCADE;
  DROP TABLE "artikel_se_hinanden_20b92b" CASCADE;
  DROP TABLE "artikel_stress_047ea7" CASCADE;
  DROP TABLE "artikel_vores_mentale_problemer_25610c" CASCADE;
  ALTER TABLE "behandling_kropsterapi" DROP CONSTRAINT "behandling_kropsterapi_hero_image_id_media_id_fk";

  ALTER TABLE "behandling_traumeterapi" DROP CONSTRAINT "behandling_traumeterapi_hero_image_id_media_id_fk";

  ALTER TABLE "behandling_se_terapi" DROP CONSTRAINT "behandling_se_terapi_hero_image_id_media_id_fk";

  ALTER TABLE "behandling_smertebehandling" DROP CONSTRAINT "behandling_smertebehandling_hero_image_id_media_id_fk";

  ALTER TABLE "behandling_ptsd_behandling" DROP CONSTRAINT "behandling_ptsd_behandling_hero_image_id_media_id_fk";

  DROP INDEX "behandling_kropsterapi_hero_image_idx";
  DROP INDEX "behandling_traumeterapi_hero_image_idx";
  DROP INDEX "behandling_se_terapi_hero_image_idx";
  DROP INDEX "behandling_smertebehandling_hero_image_idx";
  DROP INDEX "behandling_ptsd_behandling_hero_image_idx";
  ALTER TABLE "behandling_kropsterapi" DROP COLUMN "hero_title";
  ALTER TABLE "behandling_kropsterapi" DROP COLUMN "hero_image_id";
  ALTER TABLE "behandling_kropsterapi" DROP COLUMN "cta_title";
  ALTER TABLE "behandling_kropsterapi" DROP COLUMN "cta_body";
  ALTER TABLE "behandling_kropsterapi" DROP COLUMN "cta_button";
  ALTER TABLE "behandling_kropsterapi" DROP COLUMN "cta_url";
  ALTER TABLE "behandling_traumeterapi" DROP COLUMN "hero_title";
  ALTER TABLE "behandling_traumeterapi" DROP COLUMN "hero_image_id";
  ALTER TABLE "behandling_traumeterapi" DROP COLUMN "cta_title";
  ALTER TABLE "behandling_traumeterapi" DROP COLUMN "cta_body";
  ALTER TABLE "behandling_traumeterapi" DROP COLUMN "cta_button";
  ALTER TABLE "behandling_traumeterapi" DROP COLUMN "cta_url";
  ALTER TABLE "behandling_se_terapi" DROP COLUMN "hero_title";
  ALTER TABLE "behandling_se_terapi" DROP COLUMN "hero_image_id";
  ALTER TABLE "behandling_se_terapi" DROP COLUMN "cta_title";
  ALTER TABLE "behandling_se_terapi" DROP COLUMN "cta_body";
  ALTER TABLE "behandling_se_terapi" DROP COLUMN "cta_button";
  ALTER TABLE "behandling_se_terapi" DROP COLUMN "cta_url";
  ALTER TABLE "behandling_smertebehandling" DROP COLUMN "hero_title";
  ALTER TABLE "behandling_smertebehandling" DROP COLUMN "hero_image_id";
  ALTER TABLE "behandling_smertebehandling" DROP COLUMN "cta_title";
  ALTER TABLE "behandling_smertebehandling" DROP COLUMN "cta_body";
  ALTER TABLE "behandling_smertebehandling" DROP COLUMN "cta_button";
  ALTER TABLE "behandling_smertebehandling" DROP COLUMN "cta_url";
  ALTER TABLE "behandling_ptsd_behandling" DROP COLUMN "hero_title";
  ALTER TABLE "behandling_ptsd_behandling" DROP COLUMN "hero_image_id";
  ALTER TABLE "behandling_ptsd_behandling" DROP COLUMN "cta_title";
  ALTER TABLE "behandling_ptsd_behandling" DROP COLUMN "cta_body";
  ALTER TABLE "behandling_ptsd_behandling" DROP COLUMN "cta_button";
  ALTER TABLE "behandling_ptsd_behandling" DROP COLUMN "cta_url";
  ALTER TABLE "behandling_egenterapi" DROP COLUMN "hero_title";
  ALTER TABLE "behandling_egenterapi" DROP COLUMN "cta_title";
  ALTER TABLE "behandling_egenterapi" DROP COLUMN "cta_body";
  ALTER TABLE "behandling_egenterapi" DROP COLUMN "cta_button";
  ALTER TABLE "behandling_egenterapi" DROP COLUMN "cta_url";`)
}
