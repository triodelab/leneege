import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "side_ydelser" (
   "id" serial PRIMARY KEY NOT NULL,
   "widget4f86f21_text" jsonb,
   "widgetbaacf99_text" jsonb,
   "widgeta959885_title" varchar,
   "widgeta959885_image_id" integer,
   "widgeta959885_url" varchar,
   "widgetfac026c_text" jsonb,
   "widget132b1e8_label" varchar,
   "widget132b1e8_url" varchar,
   "widgetf5e6213_title" varchar,
   "widgetf5e6213_image_id" integer,
   "widgetf5e6213_url" varchar,
   "widget0e5d910_text" jsonb,
   "widgetece27a2_label" varchar,
   "widgetece27a2_url" varchar,
   "widget9577911_title" varchar,
   "widget9577911_image_id" integer,
   "widget9577911_url" varchar,
   "widgeted6c215_text" jsonb,
   "widget0eb37ee_label" varchar,
   "widget0eb37ee_url" varchar,
   "widgetc4b1202_title" varchar,
   "widgetc4b1202_image_id" integer,
   "widgetc4b1202_url" varchar,
   "widgetb0c5bd5_text" jsonb,
   "widget1a8b2cd_label" varchar,
   "widget1a8b2cd_url" varchar,
   "widget92c931a_title" varchar,
   "widget92c931a_image_id" integer,
   "widget92c931a_url" varchar,
   "widgetd4f4142_text" jsonb,
   "widget7cb22c7_label" varchar,
   "widget7cb22c7_url" varchar,
   "widgetb893827_title" varchar,
   "widgetb893827_image_id" integer,
   "widgetb893827_url" varchar,
   "widget5fe7cc3_text" jsonb,
   "widget9b6ebcf_label" varchar,
   "widget9b6ebcf_url" varchar,
   "updated_at" timestamp(3) with time zone,
   "created_at" timestamp(3) with time zone
  );

  CREATE TABLE "side_kontakt" (
   "id" serial PRIMARY KEY NOT NULL,
   "widgetdc87224_text" jsonb,
   "widget2b821d8_text" jsonb,
   "widgetcc060d8_text" jsonb,
   "widget42e7245_text" jsonb,
   "widgetb8003b0_text" jsonb,
   "widget516e404_label" varchar,
   "widget516e404_url" varchar,
   "widget64f471b_image_id" integer,
   "widget107248f_text" jsonb,
   "widgeta4d225c_text" jsonb,
   "updated_at" timestamp(3) with time zone,
   "created_at" timestamp(3) with time zone
  );

  CREATE TABLE "side_privatliv" (
   "id" serial PRIMARY KEY NOT NULL,
   "widget291b5de_text" jsonb,
   "widget38731a48_text" jsonb,
   "updated_at" timestamp(3) with time zone,
   "created_at" timestamp(3) with time zone
  );

  ALTER TABLE "side_ydelser" ADD CONSTRAINT "side_ydelser_widgeta959885_image_id_media_id_fk" FOREIGN KEY ("widgeta959885_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "side_ydelser" ADD CONSTRAINT "side_ydelser_widgetf5e6213_image_id_media_id_fk" FOREIGN KEY ("widgetf5e6213_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "side_ydelser" ADD CONSTRAINT "side_ydelser_widget9577911_image_id_media_id_fk" FOREIGN KEY ("widget9577911_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "side_ydelser" ADD CONSTRAINT "side_ydelser_widgetc4b1202_image_id_media_id_fk" FOREIGN KEY ("widgetc4b1202_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "side_ydelser" ADD CONSTRAINT "side_ydelser_widget92c931a_image_id_media_id_fk" FOREIGN KEY ("widget92c931a_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "side_ydelser" ADD CONSTRAINT "side_ydelser_widgetb893827_image_id_media_id_fk" FOREIGN KEY ("widgetb893827_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "side_kontakt" ADD CONSTRAINT "side_kontakt_widget64f471b_image_id_media_id_fk" FOREIGN KEY ("widget64f471b_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "side_ydelser_widgeta959885_image_idx" ON "side_ydelser" USING btree ("widgeta959885_image_id");
  CREATE INDEX "side_ydelser_widgetf5e6213_image_idx" ON "side_ydelser" USING btree ("widgetf5e6213_image_id");
  CREATE INDEX "side_ydelser_widget9577911_image_idx" ON "side_ydelser" USING btree ("widget9577911_image_id");
  CREATE INDEX "side_ydelser_widgetc4b1202_image_idx" ON "side_ydelser" USING btree ("widgetc4b1202_image_id");
  CREATE INDEX "side_ydelser_widget92c931a_image_idx" ON "side_ydelser" USING btree ("widget92c931a_image_id");
  CREATE INDEX "side_ydelser_widgetb893827_image_idx" ON "side_ydelser" USING btree ("widgetb893827_image_id");
  CREATE INDEX "side_kontakt_widget64f471b_image_idx" ON "side_kontakt" USING btree ("widget64f471b_image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "side_ydelser" CASCADE;
  DROP TABLE "side_kontakt" CASCADE;
  DROP TABLE "side_privatliv" CASCADE;`)
}
