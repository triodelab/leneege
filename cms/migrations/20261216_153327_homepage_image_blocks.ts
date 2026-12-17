import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_forside_introduktion_hero_image_blocks_width" AS ENUM('small', 'medium', 'large');
  CREATE TYPE "public"."enum_forside_introduktion_hero_image_blocks_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_forside_introduktion_feature_image_blocks_width" AS ENUM('small', 'medium', 'large');
  CREATE TYPE "public"."enum_forside_introduktion_feature_image_blocks_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_forside_introduktion_approach_image_blocks_width" AS ENUM('small', 'medium', 'large');
  CREATE TYPE "public"."enum_forside_introduktion_approach_image_blocks_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_forside_introduktion_services_image_blocks_width" AS ENUM('small', 'medium', 'large');
  CREATE TYPE "public"."enum_forside_introduktion_services_image_blocks_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_forside_introduktion_faq_image_blocks_width" AS ENUM('small', 'medium', 'large');
  CREATE TYPE "public"."enum_forside_introduktion_faq_image_blocks_align" AS ENUM('left', 'center', 'right');
  CREATE TABLE "forside_introduktion_hero_image_blocks" (
   "_order" integer NOT NULL,
   "_parent_id" integer NOT NULL,
   "id" varchar PRIMARY KEY NOT NULL,
   "image_id" integer NOT NULL,
   "caption" varchar,
   "width" "enum_forside_introduktion_hero_image_blocks_width" DEFAULT 'medium',
   "align" "enum_forside_introduktion_hero_image_blocks_align" DEFAULT 'center'
  );

  CREATE TABLE "forside_introduktion_feature_image_blocks" (
   "_order" integer NOT NULL,
   "_parent_id" integer NOT NULL,
   "id" varchar PRIMARY KEY NOT NULL,
   "image_id" integer NOT NULL,
   "caption" varchar,
   "width" "enum_forside_introduktion_feature_image_blocks_width" DEFAULT 'medium',
   "align" "enum_forside_introduktion_feature_image_blocks_align" DEFAULT 'center'
  );

  CREATE TABLE "forside_introduktion_approach_image_blocks" (
   "_order" integer NOT NULL,
   "_parent_id" integer NOT NULL,
   "id" varchar PRIMARY KEY NOT NULL,
   "image_id" integer NOT NULL,
   "caption" varchar,
   "width" "enum_forside_introduktion_approach_image_blocks_width" DEFAULT 'medium',
   "align" "enum_forside_introduktion_approach_image_blocks_align" DEFAULT 'center'
  );

  CREATE TABLE "forside_introduktion_services_image_blocks" (
   "_order" integer NOT NULL,
   "_parent_id" integer NOT NULL,
   "id" varchar PRIMARY KEY NOT NULL,
   "image_id" integer NOT NULL,
   "caption" varchar,
   "width" "enum_forside_introduktion_services_image_blocks_width" DEFAULT 'medium',
   "align" "enum_forside_introduktion_services_image_blocks_align" DEFAULT 'center'
  );

  CREATE TABLE "forside_introduktion_faq_image_blocks" (
   "_order" integer NOT NULL,
   "_parent_id" integer NOT NULL,
   "id" varchar PRIMARY KEY NOT NULL,
   "image_id" integer NOT NULL,
   "caption" varchar,
   "width" "enum_forside_introduktion_faq_image_blocks_width" DEFAULT 'medium',
   "align" "enum_forside_introduktion_faq_image_blocks_align" DEFAULT 'center'
  );

  ALTER TABLE "forside_introduktion" ADD COLUMN "feature_image_url" varchar DEFAULT '/kontakt/';
  ALTER TABLE "forside_introduktion_hero_image_blocks" ADD CONSTRAINT "forside_introduktion_hero_image_blocks_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "forside_introduktion_hero_image_blocks" ADD CONSTRAINT "forside_introduktion_hero_image_blocks_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forside_introduktion"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forside_introduktion_feature_image_blocks" ADD CONSTRAINT "forside_introduktion_feature_image_blocks_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "forside_introduktion_feature_image_blocks" ADD CONSTRAINT "forside_introduktion_feature_image_blocks_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forside_introduktion"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forside_introduktion_approach_image_blocks" ADD CONSTRAINT "forside_introduktion_approach_image_blocks_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "forside_introduktion_approach_image_blocks" ADD CONSTRAINT "forside_introduktion_approach_image_blocks_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forside_introduktion"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forside_introduktion_services_image_blocks" ADD CONSTRAINT "forside_introduktion_services_image_blocks_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "forside_introduktion_services_image_blocks" ADD CONSTRAINT "forside_introduktion_services_image_blocks_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forside_introduktion"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forside_introduktion_faq_image_blocks" ADD CONSTRAINT "forside_introduktion_faq_image_blocks_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "forside_introduktion_faq_image_blocks" ADD CONSTRAINT "forside_introduktion_faq_image_blocks_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forside_introduktion"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "forside_introduktion_hero_image_blocks_order_idx" ON "forside_introduktion_hero_image_blocks" USING btree ("_order");
  CREATE INDEX "forside_introduktion_hero_image_blocks_parent_id_idx" ON "forside_introduktion_hero_image_blocks" USING btree ("_parent_id");
  CREATE INDEX "forside_introduktion_hero_image_blocks_image_idx" ON "forside_introduktion_hero_image_blocks" USING btree ("image_id");
  CREATE INDEX "forside_introduktion_feature_image_blocks_order_idx" ON "forside_introduktion_feature_image_blocks" USING btree ("_order");
  CREATE INDEX "forside_introduktion_feature_image_blocks_parent_id_idx" ON "forside_introduktion_feature_image_blocks" USING btree ("_parent_id");
  CREATE INDEX "forside_introduktion_feature_image_blocks_image_idx" ON "forside_introduktion_feature_image_blocks" USING btree ("image_id");
  CREATE INDEX "forside_introduktion_approach_image_blocks_order_idx" ON "forside_introduktion_approach_image_blocks" USING btree ("_order");
  CREATE INDEX "forside_introduktion_approach_image_blocks_parent_id_idx" ON "forside_introduktion_approach_image_blocks" USING btree ("_parent_id");
  CREATE INDEX "forside_introduktion_approach_image_blocks_image_idx" ON "forside_introduktion_approach_image_blocks" USING btree ("image_id");
  CREATE INDEX "forside_introduktion_services_image_blocks_order_idx" ON "forside_introduktion_services_image_blocks" USING btree ("_order");
  CREATE INDEX "forside_introduktion_services_image_blocks_parent_id_idx" ON "forside_introduktion_services_image_blocks" USING btree ("_parent_id");
  CREATE INDEX "forside_introduktion_services_image_blocks_image_idx" ON "forside_introduktion_services_image_blocks" USING btree ("image_id");
  CREATE INDEX "forside_introduktion_faq_image_blocks_order_idx" ON "forside_introduktion_faq_image_blocks" USING btree ("_order");
  CREATE INDEX "forside_introduktion_faq_image_blocks_parent_id_idx" ON "forside_introduktion_faq_image_blocks" USING btree ("_parent_id");
  CREATE INDEX "forside_introduktion_faq_image_blocks_image_idx" ON "forside_introduktion_faq_image_blocks" USING btree ("image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "forside_introduktion_hero_image_blocks" CASCADE;
  DROP TABLE "forside_introduktion_feature_image_blocks" CASCADE;
  DROP TABLE "forside_introduktion_approach_image_blocks" CASCADE;
  DROP TABLE "forside_introduktion_services_image_blocks" CASCADE;
  DROP TABLE "forside_introduktion_faq_image_blocks" CASCADE;
  ALTER TABLE "forside_introduktion" DROP COLUMN "feature_image_url";
  DROP TYPE "public"."enum_forside_introduktion_hero_image_blocks_width";
  DROP TYPE "public"."enum_forside_introduktion_hero_image_blocks_align";
  DROP TYPE "public"."enum_forside_introduktion_feature_image_blocks_width";
  DROP TYPE "public"."enum_forside_introduktion_feature_image_blocks_align";
  DROP TYPE "public"."enum_forside_introduktion_approach_image_blocks_width";
  DROP TYPE "public"."enum_forside_introduktion_approach_image_blocks_align";
  DROP TYPE "public"."enum_forside_introduktion_services_image_blocks_width";
  DROP TYPE "public"."enum_forside_introduktion_services_image_blocks_align";
  DROP TYPE "public"."enum_forside_introduktion_faq_image_blocks_width";
  DROP TYPE "public"."enum_forside_introduktion_faq_image_blocks_align";`)
}
