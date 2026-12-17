import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "forside_introduktion_credential_logos" (
   "_order" integer NOT NULL,
   "_parent_id" integer NOT NULL,
   "id" varchar PRIMARY KEY NOT NULL,
   "legacy_src" varchar,
   "image_id" integer,
   "alt" varchar NOT NULL
  );

  ALTER TABLE "forside_introduktion" ADD COLUMN "hero_title" jsonb;
  ALTER TABLE "forside_introduktion" ADD COLUMN "hero_image_id" integer;
  ALTER TABLE "forside_introduktion" ADD COLUMN "hero_book_label" varchar DEFAULT 'Book en tid';
  ALTER TABLE "forside_introduktion" ADD COLUMN "hero_book_url" varchar DEFAULT 'https://vanloese-kropsterapi.planway.com/';
  ALTER TABLE "forside_introduktion" ADD COLUMN "hero_contact_label" varchar DEFAULT 'Kontakt mig';
  ALTER TABLE "forside_introduktion" ADD COLUMN "hero_contact_url" varchar DEFAULT '/kontakt/';
  ALTER TABLE "forside_introduktion" ADD COLUMN "feature_title" jsonb;
  ALTER TABLE "forside_introduktion" ADD COLUMN "feature_subtitle" jsonb;
  ALTER TABLE "forside_introduktion" ADD COLUMN "feature_body" jsonb;
  ALTER TABLE "forside_introduktion" ADD COLUMN "contact_title" jsonb;
  ALTER TABLE "forside_introduktion" ADD COLUMN "contact_hours" jsonb;
  ALTER TABLE "forside_introduktion" ADD COLUMN "feature_image_id" integer;
  ALTER TABLE "forside_introduktion" ADD COLUMN "feature_link_label" varchar DEFAULT 'Læs mere';
  ALTER TABLE "forside_introduktion" ADD COLUMN "feature_link_url" varchar DEFAULT '/ydelser/kropsterapi/';
  ALTER TABLE "forside_introduktion" ADD COLUMN "home_contact_email" varchar DEFAULT 'lene@vanloesekropsterapi.dk';
  ALTER TABLE "forside_introduktion" ADD COLUMN "home_contact_phone" varchar DEFAULT '+45 27 50 92 62';
  ALTER TABLE "forside_introduktion" ADD COLUMN "approach_title" jsonb;
  ALTER TABLE "forside_introduktion" ADD COLUMN "approach_body" jsonb;
  ALTER TABLE "forside_introduktion" ADD COLUMN "approach_image_id" integer;
  ALTER TABLE "forside_introduktion" ADD COLUMN "intro_link_label" varchar DEFAULT 'Læs mere om min tilgang';
  ALTER TABLE "forside_introduktion" ADD COLUMN "intro_link_url" varchar DEFAULT '/om-mig/#min-tilgang';
  ALTER TABLE "forside_introduktion" ADD COLUMN "approach_link_label" varchar DEFAULT 'Læs mere om min tilgang';
  ALTER TABLE "forside_introduktion" ADD COLUMN "approach_link_url" varchar DEFAULT '/om-mig/#min-tilgang';
  ALTER TABLE "forside_introduktion" ADD COLUMN "services_eyebrow" jsonb;
  ALTER TABLE "forside_introduktion" ADD COLUMN "services_title" jsonb;
  ALTER TABLE "forside_introduktion" ADD COLUMN "service_stress_title" jsonb;
  ALTER TABLE "forside_introduktion" ADD COLUMN "service_stress_body" jsonb;
  ALTER TABLE "forside_introduktion" ADD COLUMN "service_stress_image_id" integer;
  ALTER TABLE "forside_introduktion" ADD COLUMN "service_stress_link_label" varchar DEFAULT 'LÆS MERE';
  ALTER TABLE "forside_introduktion" ADD COLUMN "service_stress_link_url" varchar DEFAULT '/ydelser/kropsterapi/';
  ALTER TABLE "forside_introduktion" ADD COLUMN "service_pain_title" jsonb;
  ALTER TABLE "forside_introduktion" ADD COLUMN "service_pain_body" jsonb;
  ALTER TABLE "forside_introduktion" ADD COLUMN "service_pain_image_id" integer;
  ALTER TABLE "forside_introduktion" ADD COLUMN "service_pain_link_label" varchar DEFAULT 'LÆS MERE';
  ALTER TABLE "forside_introduktion" ADD COLUMN "service_pain_link_url" varchar DEFAULT '/ydelser/smertebehandling/';
  ALTER TABLE "forside_introduktion" ADD COLUMN "service_trauma_title" jsonb;
  ALTER TABLE "forside_introduktion" ADD COLUMN "service_trauma_body" jsonb;
  ALTER TABLE "forside_introduktion" ADD COLUMN "service_trauma_image_id" integer;
  ALTER TABLE "forside_introduktion" ADD COLUMN "service_trauma_link_label" varchar DEFAULT 'LÆS MERE';
  ALTER TABLE "forside_introduktion" ADD COLUMN "service_trauma_link_url" varchar DEFAULT '/ydelser/traumeterapi/';
  ALTER TABLE "forside_introduktion" ADD COLUMN "service_ptsd_title" jsonb;
  ALTER TABLE "forside_introduktion" ADD COLUMN "service_ptsd_body" jsonb;
  ALTER TABLE "forside_introduktion" ADD COLUMN "service_ptsd_image_id" integer;
  ALTER TABLE "forside_introduktion" ADD COLUMN "service_ptsd_link_label" varchar DEFAULT 'LÆS MERE';
  ALTER TABLE "forside_introduktion" ADD COLUMN "service_ptsd_link_url" varchar DEFAULT '/ydelser/ptsd-behandling/';
  ALTER TABLE "forside_introduktion" ADD COLUMN "service_se_title" jsonb;
  ALTER TABLE "forside_introduktion" ADD COLUMN "service_se_body" jsonb;
  ALTER TABLE "forside_introduktion" ADD COLUMN "service_se_image_id" integer;
  ALTER TABLE "forside_introduktion" ADD COLUMN "service_se_link_label" varchar DEFAULT 'LÆS MERE';
  ALTER TABLE "forside_introduktion" ADD COLUMN "service_se_link_url" varchar DEFAULT '/ydelser/se-terapi/';
  ALTER TABLE "forside_introduktion" ADD COLUMN "service_therapists_title" jsonb;
  ALTER TABLE "forside_introduktion" ADD COLUMN "service_therapists_body" jsonb;
  ALTER TABLE "forside_introduktion" ADD COLUMN "service_therapists_image_id" integer;
  ALTER TABLE "forside_introduktion" ADD COLUMN "service_therapists_link_label" varchar DEFAULT 'LÆS MERE';
  ALTER TABLE "forside_introduktion" ADD COLUMN "service_therapists_link_url" varchar DEFAULT '/ydelser/egenterapi/';
  ALTER TABLE "forside_introduktion" ADD COLUMN "faq_title" jsonb;
  ALTER TABLE "forside_introduktion" ADD COLUMN "faq1_question" jsonb;
  ALTER TABLE "forside_introduktion" ADD COLUMN "faq1_answer" jsonb;
  ALTER TABLE "forside_introduktion" ADD COLUMN "faq2_question" jsonb;
  ALTER TABLE "forside_introduktion" ADD COLUMN "faq2_answer" jsonb;
  ALTER TABLE "forside_introduktion" ADD COLUMN "faq3_question" jsonb;
  ALTER TABLE "forside_introduktion" ADD COLUMN "faq3_answer" jsonb;
  ALTER TABLE "forside_introduktion" ADD COLUMN "faq4_question" jsonb;
  ALTER TABLE "forside_introduktion" ADD COLUMN "faq4_answer" jsonb;
  ALTER TABLE "forside_introduktion" ADD COLUMN "faq_contact_label" varchar DEFAULT 'Kontakt mig i dag';
  ALTER TABLE "forside_introduktion" ADD COLUMN "faq_contact_url" varchar DEFAULT '/kontakt/';
  ALTER TABLE "forside_introduktion_credential_logos" ADD CONSTRAINT "forside_introduktion_credential_logos_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "forside_introduktion_credential_logos" ADD CONSTRAINT "forside_introduktion_credential_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forside_introduktion"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "forside_introduktion_credential_logos_order_idx" ON "forside_introduktion_credential_logos" USING btree ("_order");
  CREATE INDEX "forside_introduktion_credential_logos_parent_id_idx" ON "forside_introduktion_credential_logos" USING btree ("_parent_id");
  CREATE INDEX "forside_introduktion_credential_logos_image_idx" ON "forside_introduktion_credential_logos" USING btree ("image_id");
  ALTER TABLE "forside_introduktion" ADD CONSTRAINT "forside_introduktion_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "forside_introduktion" ADD CONSTRAINT "forside_introduktion_feature_image_id_media_id_fk" FOREIGN KEY ("feature_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "forside_introduktion" ADD CONSTRAINT "forside_introduktion_approach_image_id_media_id_fk" FOREIGN KEY ("approach_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "forside_introduktion" ADD CONSTRAINT "forside_introduktion_service_stress_image_id_media_id_fk" FOREIGN KEY ("service_stress_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "forside_introduktion" ADD CONSTRAINT "forside_introduktion_service_pain_image_id_media_id_fk" FOREIGN KEY ("service_pain_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "forside_introduktion" ADD CONSTRAINT "forside_introduktion_service_trauma_image_id_media_id_fk" FOREIGN KEY ("service_trauma_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "forside_introduktion" ADD CONSTRAINT "forside_introduktion_service_ptsd_image_id_media_id_fk" FOREIGN KEY ("service_ptsd_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "forside_introduktion" ADD CONSTRAINT "forside_introduktion_service_se_image_id_media_id_fk" FOREIGN KEY ("service_se_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "forside_introduktion" ADD CONSTRAINT "forside_introduktion_service_therapists_image_id_media_id_fk" FOREIGN KEY ("service_therapists_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "forside_introduktion_hero_image_idx" ON "forside_introduktion" USING btree ("hero_image_id");
  CREATE INDEX "forside_introduktion_feature_image_idx" ON "forside_introduktion" USING btree ("feature_image_id");
  CREATE INDEX "forside_introduktion_approach_image_idx" ON "forside_introduktion" USING btree ("approach_image_id");
  CREATE INDEX "forside_introduktion_service_stress_image_idx" ON "forside_introduktion" USING btree ("service_stress_image_id");
  CREATE INDEX "forside_introduktion_service_pain_image_idx" ON "forside_introduktion" USING btree ("service_pain_image_id");
  CREATE INDEX "forside_introduktion_service_trauma_image_idx" ON "forside_introduktion" USING btree ("service_trauma_image_id");
  CREATE INDEX "forside_introduktion_service_ptsd_image_idx" ON "forside_introduktion" USING btree ("service_ptsd_image_id");
  CREATE INDEX "forside_introduktion_service_se_image_idx" ON "forside_introduktion" USING btree ("service_se_image_id");
  CREATE INDEX "forside_introduktion_service_therapists_image_idx" ON "forside_introduktion" USING btree ("service_therapists_image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "forside_introduktion_credential_logos" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "forside_introduktion_credential_logos" CASCADE;
  ALTER TABLE "forside_introduktion" DROP CONSTRAINT "forside_introduktion_hero_image_id_media_id_fk";

  ALTER TABLE "forside_introduktion" DROP CONSTRAINT "forside_introduktion_feature_image_id_media_id_fk";

  ALTER TABLE "forside_introduktion" DROP CONSTRAINT "forside_introduktion_approach_image_id_media_id_fk";

  ALTER TABLE "forside_introduktion" DROP CONSTRAINT "forside_introduktion_service_stress_image_id_media_id_fk";

  ALTER TABLE "forside_introduktion" DROP CONSTRAINT "forside_introduktion_service_pain_image_id_media_id_fk";

  ALTER TABLE "forside_introduktion" DROP CONSTRAINT "forside_introduktion_service_trauma_image_id_media_id_fk";

  ALTER TABLE "forside_introduktion" DROP CONSTRAINT "forside_introduktion_service_ptsd_image_id_media_id_fk";

  ALTER TABLE "forside_introduktion" DROP CONSTRAINT "forside_introduktion_service_se_image_id_media_id_fk";

  ALTER TABLE "forside_introduktion" DROP CONSTRAINT "forside_introduktion_service_therapists_image_id_media_id_fk";

  DROP INDEX "forside_introduktion_hero_image_idx";
  DROP INDEX "forside_introduktion_feature_image_idx";
  DROP INDEX "forside_introduktion_approach_image_idx";
  DROP INDEX "forside_introduktion_service_stress_image_idx";
  DROP INDEX "forside_introduktion_service_pain_image_idx";
  DROP INDEX "forside_introduktion_service_trauma_image_idx";
  DROP INDEX "forside_introduktion_service_ptsd_image_idx";
  DROP INDEX "forside_introduktion_service_se_image_idx";
  DROP INDEX "forside_introduktion_service_therapists_image_idx";
  ALTER TABLE "forside_introduktion" DROP COLUMN "hero_title";
  ALTER TABLE "forside_introduktion" DROP COLUMN "hero_image_id";
  ALTER TABLE "forside_introduktion" DROP COLUMN "hero_book_label";
  ALTER TABLE "forside_introduktion" DROP COLUMN "hero_book_url";
  ALTER TABLE "forside_introduktion" DROP COLUMN "hero_contact_label";
  ALTER TABLE "forside_introduktion" DROP COLUMN "hero_contact_url";
  ALTER TABLE "forside_introduktion" DROP COLUMN "feature_title";
  ALTER TABLE "forside_introduktion" DROP COLUMN "feature_subtitle";
  ALTER TABLE "forside_introduktion" DROP COLUMN "feature_body";
  ALTER TABLE "forside_introduktion" DROP COLUMN "contact_title";
  ALTER TABLE "forside_introduktion" DROP COLUMN "contact_hours";
  ALTER TABLE "forside_introduktion" DROP COLUMN "feature_image_id";
  ALTER TABLE "forside_introduktion" DROP COLUMN "feature_link_label";
  ALTER TABLE "forside_introduktion" DROP COLUMN "feature_link_url";
  ALTER TABLE "forside_introduktion" DROP COLUMN "home_contact_email";
  ALTER TABLE "forside_introduktion" DROP COLUMN "home_contact_phone";
  ALTER TABLE "forside_introduktion" DROP COLUMN "approach_title";
  ALTER TABLE "forside_introduktion" DROP COLUMN "approach_body";
  ALTER TABLE "forside_introduktion" DROP COLUMN "approach_image_id";
  ALTER TABLE "forside_introduktion" DROP COLUMN "intro_link_label";
  ALTER TABLE "forside_introduktion" DROP COLUMN "intro_link_url";
  ALTER TABLE "forside_introduktion" DROP COLUMN "approach_link_label";
  ALTER TABLE "forside_introduktion" DROP COLUMN "approach_link_url";
  ALTER TABLE "forside_introduktion" DROP COLUMN "services_eyebrow";
  ALTER TABLE "forside_introduktion" DROP COLUMN "services_title";
  ALTER TABLE "forside_introduktion" DROP COLUMN "service_stress_title";
  ALTER TABLE "forside_introduktion" DROP COLUMN "service_stress_body";
  ALTER TABLE "forside_introduktion" DROP COLUMN "service_stress_image_id";
  ALTER TABLE "forside_introduktion" DROP COLUMN "service_stress_link_label";
  ALTER TABLE "forside_introduktion" DROP COLUMN "service_stress_link_url";
  ALTER TABLE "forside_introduktion" DROP COLUMN "service_pain_title";
  ALTER TABLE "forside_introduktion" DROP COLUMN "service_pain_body";
  ALTER TABLE "forside_introduktion" DROP COLUMN "service_pain_image_id";
  ALTER TABLE "forside_introduktion" DROP COLUMN "service_pain_link_label";
  ALTER TABLE "forside_introduktion" DROP COLUMN "service_pain_link_url";
  ALTER TABLE "forside_introduktion" DROP COLUMN "service_trauma_title";
  ALTER TABLE "forside_introduktion" DROP COLUMN "service_trauma_body";
  ALTER TABLE "forside_introduktion" DROP COLUMN "service_trauma_image_id";
  ALTER TABLE "forside_introduktion" DROP COLUMN "service_trauma_link_label";
  ALTER TABLE "forside_introduktion" DROP COLUMN "service_trauma_link_url";
  ALTER TABLE "forside_introduktion" DROP COLUMN "service_ptsd_title";
  ALTER TABLE "forside_introduktion" DROP COLUMN "service_ptsd_body";
  ALTER TABLE "forside_introduktion" DROP COLUMN "service_ptsd_image_id";
  ALTER TABLE "forside_introduktion" DROP COLUMN "service_ptsd_link_label";
  ALTER TABLE "forside_introduktion" DROP COLUMN "service_ptsd_link_url";
  ALTER TABLE "forside_introduktion" DROP COLUMN "service_se_title";
  ALTER TABLE "forside_introduktion" DROP COLUMN "service_se_body";
  ALTER TABLE "forside_introduktion" DROP COLUMN "service_se_image_id";
  ALTER TABLE "forside_introduktion" DROP COLUMN "service_se_link_label";
  ALTER TABLE "forside_introduktion" DROP COLUMN "service_se_link_url";
  ALTER TABLE "forside_introduktion" DROP COLUMN "service_therapists_title";
  ALTER TABLE "forside_introduktion" DROP COLUMN "service_therapists_body";
  ALTER TABLE "forside_introduktion" DROP COLUMN "service_therapists_image_id";
  ALTER TABLE "forside_introduktion" DROP COLUMN "service_therapists_link_label";
  ALTER TABLE "forside_introduktion" DROP COLUMN "service_therapists_link_url";
  ALTER TABLE "forside_introduktion" DROP COLUMN "faq_title";
  ALTER TABLE "forside_introduktion" DROP COLUMN "faq1_question";
  ALTER TABLE "forside_introduktion" DROP COLUMN "faq1_answer";
  ALTER TABLE "forside_introduktion" DROP COLUMN "faq2_question";
  ALTER TABLE "forside_introduktion" DROP COLUMN "faq2_answer";
  ALTER TABLE "forside_introduktion" DROP COLUMN "faq3_question";
  ALTER TABLE "forside_introduktion" DROP COLUMN "faq3_answer";
  ALTER TABLE "forside_introduktion" DROP COLUMN "faq4_question";
  ALTER TABLE "forside_introduktion" DROP COLUMN "faq4_answer";
  ALTER TABLE "forside_introduktion" DROP COLUMN "faq_contact_label";
  ALTER TABLE "forside_introduktion" DROP COLUMN "faq_contact_url";`)
}
