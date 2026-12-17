import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "behandling_stress_angst_og_uro" (
   "id" serial PRIMARY KEY NOT NULL,
   "hero_title" varchar,
   "hero_image_id" integer,
   "row1_text" jsonb,
   "row1_image_id" integer,
   "row2_text" jsonb,
   "row2_image_id" integer,
   "row3_text" jsonb,
   "row3_image_id" integer,
   "row4_text" jsonb,
   "row4_image_id" integer,
   "cta_image_id" integer,
   "cta_title" varchar,
   "cta_body" varchar,
   "cta_button" varchar,
   "cta_url" varchar,
   "widgete102585_text" jsonb,
   "widget0c2365a_text" jsonb,
   "updated_at" timestamp(3) with time zone,
   "created_at" timestamp(3) with time zone
  );

  CREATE TABLE "behandling_kropsterapi_ved_kraeft" (
   "id" serial PRIMARY KEY NOT NULL,
   "hero_title" varchar,
   "hero_image_id" integer,
   "row1_text" jsonb,
   "row1_image_id" integer,
   "row2_text" jsonb,
   "row2_image_id" integer,
   "row3_text" jsonb,
   "row3_image_id" integer,
   "row4_text" jsonb,
   "row4_image_id" integer,
   "cta_image_id" integer,
   "cta_title" varchar,
   "cta_body" varchar,
   "cta_button" varchar,
   "cta_url" varchar,
   "widgete102585_text" jsonb,
   "widget0c2365a_text" jsonb,
   "updated_at" timestamp(3) with time zone,
   "created_at" timestamp(3) with time zone
  );

  ALTER TABLE "forside_introduktion" ALTER COLUMN "service_stress_link_url" SET DEFAULT '/ydelser/stress-angst-og-uro/';
  ALTER TABLE "forside_introduktion" ALTER COLUMN "service_therapists_link_url" SET DEFAULT '/ydelser/kropsterapi-ved-kraeft/';
  ALTER TABLE "behandling_stress_angst_og_uro" ADD CONSTRAINT "behandling_stress_angst_og_uro_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "behandling_stress_angst_og_uro" ADD CONSTRAINT "behandling_stress_angst_og_uro_row1_image_id_media_id_fk" FOREIGN KEY ("row1_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "behandling_stress_angst_og_uro" ADD CONSTRAINT "behandling_stress_angst_og_uro_row2_image_id_media_id_fk" FOREIGN KEY ("row2_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "behandling_stress_angst_og_uro" ADD CONSTRAINT "behandling_stress_angst_og_uro_row3_image_id_media_id_fk" FOREIGN KEY ("row3_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "behandling_stress_angst_og_uro" ADD CONSTRAINT "behandling_stress_angst_og_uro_row4_image_id_media_id_fk" FOREIGN KEY ("row4_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "behandling_stress_angst_og_uro" ADD CONSTRAINT "behandling_stress_angst_og_uro_cta_image_id_media_id_fk" FOREIGN KEY ("cta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "behandling_kropsterapi_ved_kraeft" ADD CONSTRAINT "behandling_kropsterapi_ved_kraeft_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "behandling_kropsterapi_ved_kraeft" ADD CONSTRAINT "behandling_kropsterapi_ved_kraeft_row1_image_id_media_id_fk" FOREIGN KEY ("row1_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "behandling_kropsterapi_ved_kraeft" ADD CONSTRAINT "behandling_kropsterapi_ved_kraeft_row2_image_id_media_id_fk" FOREIGN KEY ("row2_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "behandling_kropsterapi_ved_kraeft" ADD CONSTRAINT "behandling_kropsterapi_ved_kraeft_row3_image_id_media_id_fk" FOREIGN KEY ("row3_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "behandling_kropsterapi_ved_kraeft" ADD CONSTRAINT "behandling_kropsterapi_ved_kraeft_row4_image_id_media_id_fk" FOREIGN KEY ("row4_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "behandling_kropsterapi_ved_kraeft" ADD CONSTRAINT "behandling_kropsterapi_ved_kraeft_cta_image_id_media_id_fk" FOREIGN KEY ("cta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "behandling_stress_angst_og_uro_hero_image_idx" ON "behandling_stress_angst_og_uro" USING btree ("hero_image_id");
  CREATE INDEX "behandling_stress_angst_og_uro_row1_image_idx" ON "behandling_stress_angst_og_uro" USING btree ("row1_image_id");
  CREATE INDEX "behandling_stress_angst_og_uro_row2_image_idx" ON "behandling_stress_angst_og_uro" USING btree ("row2_image_id");
  CREATE INDEX "behandling_stress_angst_og_uro_row3_image_idx" ON "behandling_stress_angst_og_uro" USING btree ("row3_image_id");
  CREATE INDEX "behandling_stress_angst_og_uro_row4_image_idx" ON "behandling_stress_angst_og_uro" USING btree ("row4_image_id");
  CREATE INDEX "behandling_stress_angst_og_uro_cta_image_idx" ON "behandling_stress_angst_og_uro" USING btree ("cta_image_id");
  CREATE INDEX "behandling_kropsterapi_ved_kraeft_hero_image_idx" ON "behandling_kropsterapi_ved_kraeft" USING btree ("hero_image_id");
  CREATE INDEX "behandling_kropsterapi_ved_kraeft_row1_image_idx" ON "behandling_kropsterapi_ved_kraeft" USING btree ("row1_image_id");
  CREATE INDEX "behandling_kropsterapi_ved_kraeft_row2_image_idx" ON "behandling_kropsterapi_ved_kraeft" USING btree ("row2_image_id");
  CREATE INDEX "behandling_kropsterapi_ved_kraeft_row3_image_idx" ON "behandling_kropsterapi_ved_kraeft" USING btree ("row3_image_id");
  CREATE INDEX "behandling_kropsterapi_ved_kraeft_row4_image_idx" ON "behandling_kropsterapi_ved_kraeft" USING btree ("row4_image_id");
  CREATE INDEX "behandling_kropsterapi_ved_kraeft_cta_image_idx" ON "behandling_kropsterapi_ved_kraeft" USING btree ("cta_image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "behandling_stress_angst_og_uro" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "behandling_kropsterapi_ved_kraeft" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "behandling_stress_angst_og_uro" CASCADE;
  DROP TABLE "behandling_kropsterapi_ved_kraeft" CASCADE;
  ALTER TABLE "forside_introduktion" ALTER COLUMN "service_stress_link_url" SET DEFAULT '/ydelser/kropsterapi/';
  ALTER TABLE "forside_introduktion" ALTER COLUMN "service_therapists_link_url" SET DEFAULT '/ydelser/egenterapi/';`)
}
