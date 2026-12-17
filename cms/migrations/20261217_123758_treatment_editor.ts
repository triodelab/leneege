import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "behandling_kropsterapi" (
   "id" serial PRIMARY KEY NOT NULL,
   "row1_text" jsonb,
   "row1_image_id" integer,
   "row2_text" jsonb,
   "row2_image_id" integer,
   "row3_text" jsonb,
   "row3_image_id" integer,
   "row4_text" jsonb,
   "row4_image_id" integer,
   "updated_at" timestamp(3) with time zone,
   "created_at" timestamp(3) with time zone
  );

  CREATE TABLE "behandling_traumeterapi" (
   "id" serial PRIMARY KEY NOT NULL,
   "row1_text" jsonb,
   "row1_image_id" integer,
   "row2_text" jsonb,
   "row2_image_id" integer,
   "row3_text" jsonb,
   "row3_image_id" integer,
   "row4_text" jsonb,
   "row4_image_id" integer,
   "updated_at" timestamp(3) with time zone,
   "created_at" timestamp(3) with time zone
  );

  CREATE TABLE "behandling_se_terapi" (
   "id" serial PRIMARY KEY NOT NULL,
   "row1_text" jsonb,
   "row1_image_id" integer,
   "row2_text" jsonb,
   "row2_image_id" integer,
   "row3_text" jsonb,
   "row3_image_id" integer,
   "row4_text" jsonb,
   "row4_image_id" integer,
   "row5_text" jsonb,
   "row5_image_id" integer,
   "updated_at" timestamp(3) with time zone,
   "created_at" timestamp(3) with time zone
  );

  CREATE TABLE "behandling_smertebehandling" (
   "id" serial PRIMARY KEY NOT NULL,
   "row1_text" jsonb,
   "row1_image_id" integer,
   "row2_text" jsonb,
   "row2_image_id" integer,
   "row3_text" jsonb,
   "row3_image_id" integer,
   "updated_at" timestamp(3) with time zone,
   "created_at" timestamp(3) with time zone
  );

  CREATE TABLE "behandling_ptsd_behandling" (
   "id" serial PRIMARY KEY NOT NULL,
   "row1_text" jsonb,
   "row1_image_id" integer,
   "row2_text" jsonb,
   "row2_image_id" integer,
   "row3_text" jsonb,
   "row3_image_id" integer,
   "row4_text" jsonb,
   "row4_image_id" integer,
   "row5_text" jsonb,
   "row5_image_id" integer,
   "row6_text" jsonb,
   "row6_image_id" integer,
   "updated_at" timestamp(3) with time zone,
   "created_at" timestamp(3) with time zone
  );

  CREATE TABLE "behandling_egenterapi" (
   "id" serial PRIMARY KEY NOT NULL,
   "row1_text" jsonb,
   "row1_image_id" integer,
   "row2_text" jsonb,
   "row2_image_id" integer,
   "row3_text" jsonb,
   "row3_image_id" integer,
   "row4_text" jsonb,
   "row4_image_id" integer,
   "updated_at" timestamp(3) with time zone,
   "created_at" timestamp(3) with time zone
  );

  ALTER TABLE "behandling_kropsterapi" ADD CONSTRAINT "behandling_kropsterapi_row1_image_id_media_id_fk" FOREIGN KEY ("row1_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "behandling_kropsterapi" ADD CONSTRAINT "behandling_kropsterapi_row2_image_id_media_id_fk" FOREIGN KEY ("row2_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "behandling_kropsterapi" ADD CONSTRAINT "behandling_kropsterapi_row3_image_id_media_id_fk" FOREIGN KEY ("row3_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "behandling_kropsterapi" ADD CONSTRAINT "behandling_kropsterapi_row4_image_id_media_id_fk" FOREIGN KEY ("row4_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "behandling_traumeterapi" ADD CONSTRAINT "behandling_traumeterapi_row1_image_id_media_id_fk" FOREIGN KEY ("row1_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "behandling_traumeterapi" ADD CONSTRAINT "behandling_traumeterapi_row2_image_id_media_id_fk" FOREIGN KEY ("row2_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "behandling_traumeterapi" ADD CONSTRAINT "behandling_traumeterapi_row3_image_id_media_id_fk" FOREIGN KEY ("row3_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "behandling_traumeterapi" ADD CONSTRAINT "behandling_traumeterapi_row4_image_id_media_id_fk" FOREIGN KEY ("row4_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "behandling_se_terapi" ADD CONSTRAINT "behandling_se_terapi_row1_image_id_media_id_fk" FOREIGN KEY ("row1_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "behandling_se_terapi" ADD CONSTRAINT "behandling_se_terapi_row2_image_id_media_id_fk" FOREIGN KEY ("row2_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "behandling_se_terapi" ADD CONSTRAINT "behandling_se_terapi_row3_image_id_media_id_fk" FOREIGN KEY ("row3_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "behandling_se_terapi" ADD CONSTRAINT "behandling_se_terapi_row4_image_id_media_id_fk" FOREIGN KEY ("row4_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "behandling_se_terapi" ADD CONSTRAINT "behandling_se_terapi_row5_image_id_media_id_fk" FOREIGN KEY ("row5_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "behandling_smertebehandling" ADD CONSTRAINT "behandling_smertebehandling_row1_image_id_media_id_fk" FOREIGN KEY ("row1_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "behandling_smertebehandling" ADD CONSTRAINT "behandling_smertebehandling_row2_image_id_media_id_fk" FOREIGN KEY ("row2_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "behandling_smertebehandling" ADD CONSTRAINT "behandling_smertebehandling_row3_image_id_media_id_fk" FOREIGN KEY ("row3_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "behandling_ptsd_behandling" ADD CONSTRAINT "behandling_ptsd_behandling_row1_image_id_media_id_fk" FOREIGN KEY ("row1_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "behandling_ptsd_behandling" ADD CONSTRAINT "behandling_ptsd_behandling_row2_image_id_media_id_fk" FOREIGN KEY ("row2_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "behandling_ptsd_behandling" ADD CONSTRAINT "behandling_ptsd_behandling_row3_image_id_media_id_fk" FOREIGN KEY ("row3_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "behandling_ptsd_behandling" ADD CONSTRAINT "behandling_ptsd_behandling_row4_image_id_media_id_fk" FOREIGN KEY ("row4_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "behandling_ptsd_behandling" ADD CONSTRAINT "behandling_ptsd_behandling_row5_image_id_media_id_fk" FOREIGN KEY ("row5_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "behandling_ptsd_behandling" ADD CONSTRAINT "behandling_ptsd_behandling_row6_image_id_media_id_fk" FOREIGN KEY ("row6_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "behandling_egenterapi" ADD CONSTRAINT "behandling_egenterapi_row1_image_id_media_id_fk" FOREIGN KEY ("row1_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "behandling_egenterapi" ADD CONSTRAINT "behandling_egenterapi_row2_image_id_media_id_fk" FOREIGN KEY ("row2_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "behandling_egenterapi" ADD CONSTRAINT "behandling_egenterapi_row3_image_id_media_id_fk" FOREIGN KEY ("row3_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "behandling_egenterapi" ADD CONSTRAINT "behandling_egenterapi_row4_image_id_media_id_fk" FOREIGN KEY ("row4_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "behandling_kropsterapi_row1_image_idx" ON "behandling_kropsterapi" USING btree ("row1_image_id");
  CREATE INDEX "behandling_kropsterapi_row2_image_idx" ON "behandling_kropsterapi" USING btree ("row2_image_id");
  CREATE INDEX "behandling_kropsterapi_row3_image_idx" ON "behandling_kropsterapi" USING btree ("row3_image_id");
  CREATE INDEX "behandling_kropsterapi_row4_image_idx" ON "behandling_kropsterapi" USING btree ("row4_image_id");
  CREATE INDEX "behandling_traumeterapi_row1_image_idx" ON "behandling_traumeterapi" USING btree ("row1_image_id");
  CREATE INDEX "behandling_traumeterapi_row2_image_idx" ON "behandling_traumeterapi" USING btree ("row2_image_id");
  CREATE INDEX "behandling_traumeterapi_row3_image_idx" ON "behandling_traumeterapi" USING btree ("row3_image_id");
  CREATE INDEX "behandling_traumeterapi_row4_image_idx" ON "behandling_traumeterapi" USING btree ("row4_image_id");
  CREATE INDEX "behandling_se_terapi_row1_image_idx" ON "behandling_se_terapi" USING btree ("row1_image_id");
  CREATE INDEX "behandling_se_terapi_row2_image_idx" ON "behandling_se_terapi" USING btree ("row2_image_id");
  CREATE INDEX "behandling_se_terapi_row3_image_idx" ON "behandling_se_terapi" USING btree ("row3_image_id");
  CREATE INDEX "behandling_se_terapi_row4_image_idx" ON "behandling_se_terapi" USING btree ("row4_image_id");
  CREATE INDEX "behandling_se_terapi_row5_image_idx" ON "behandling_se_terapi" USING btree ("row5_image_id");
  CREATE INDEX "behandling_smertebehandling_row1_image_idx" ON "behandling_smertebehandling" USING btree ("row1_image_id");
  CREATE INDEX "behandling_smertebehandling_row2_image_idx" ON "behandling_smertebehandling" USING btree ("row2_image_id");
  CREATE INDEX "behandling_smertebehandling_row3_image_idx" ON "behandling_smertebehandling" USING btree ("row3_image_id");
  CREATE INDEX "behandling_ptsd_behandling_row1_image_idx" ON "behandling_ptsd_behandling" USING btree ("row1_image_id");
  CREATE INDEX "behandling_ptsd_behandling_row2_image_idx" ON "behandling_ptsd_behandling" USING btree ("row2_image_id");
  CREATE INDEX "behandling_ptsd_behandling_row3_image_idx" ON "behandling_ptsd_behandling" USING btree ("row3_image_id");
  CREATE INDEX "behandling_ptsd_behandling_row4_image_idx" ON "behandling_ptsd_behandling" USING btree ("row4_image_id");
  CREATE INDEX "behandling_ptsd_behandling_row5_image_idx" ON "behandling_ptsd_behandling" USING btree ("row5_image_id");
  CREATE INDEX "behandling_ptsd_behandling_row6_image_idx" ON "behandling_ptsd_behandling" USING btree ("row6_image_id");
  CREATE INDEX "behandling_egenterapi_row1_image_idx" ON "behandling_egenterapi" USING btree ("row1_image_id");
  CREATE INDEX "behandling_egenterapi_row2_image_idx" ON "behandling_egenterapi" USING btree ("row2_image_id");
  CREATE INDEX "behandling_egenterapi_row3_image_idx" ON "behandling_egenterapi" USING btree ("row3_image_id");
  CREATE INDEX "behandling_egenterapi_row4_image_idx" ON "behandling_egenterapi" USING btree ("row4_image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "behandling_kropsterapi" CASCADE;
  DROP TABLE "behandling_traumeterapi" CASCADE;
  DROP TABLE "behandling_se_terapi" CASCADE;
  DROP TABLE "behandling_smertebehandling" CASCADE;
  DROP TABLE "behandling_ptsd_behandling" CASCADE;
  DROP TABLE "behandling_egenterapi" CASCADE;`)
}
