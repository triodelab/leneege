import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_forside_introduktion_image_blocks_width" AS ENUM('small', 'medium', 'large');
  CREATE TYPE "public"."enum_forside_introduktion_image_blocks_align" AS ENUM('left', 'center', 'right');
  CREATE TABLE "media" (
   "id" serial PRIMARY KEY NOT NULL,
   "alt" varchar NOT NULL,
   "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
   "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
   "url" varchar,
   "thumbnail_u_r_l" varchar,
   "filename" varchar,
   "mime_type" varchar,
   "filesize" numeric,
   "width" numeric,
   "height" numeric,
   "focal_x" numeric,
   "focal_y" numeric
  );

  CREATE TABLE "forside_introduktion_image_blocks" (
   "_order" integer NOT NULL,
   "_parent_id" integer NOT NULL,
   "id" varchar PRIMARY KEY NOT NULL,
   "image_id" integer NOT NULL,
   "caption" varchar,
   "width" "enum_forside_introduktion_image_blocks_width" DEFAULT 'medium',
   "align" "enum_forside_introduktion_image_blocks_align" DEFAULT 'center'
  );

  CREATE TABLE "navigation_items_children" (
   "_order" integer NOT NULL,
   "_parent_id" varchar NOT NULL,
   "id" varchar PRIMARY KEY NOT NULL,
   "label" varchar NOT NULL,
   "href" varchar NOT NULL,
   "new_window" boolean DEFAULT false
  );

  CREATE TABLE "navigation_items" (
   "_order" integer NOT NULL,
   "_parent_id" integer NOT NULL,
   "id" varchar PRIMARY KEY NOT NULL,
   "label" varchar NOT NULL,
   "href" varchar NOT NULL,
   "new_window" boolean DEFAULT false
  );

  CREATE TABLE "navigation" (
   "id" serial PRIMARY KEY NOT NULL,
   "font_size" numeric DEFAULT 13,
   "updated_at" timestamp(3) with time zone,
   "created_at" timestamp(3) with time zone
  );

  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "media_id" integer;
  ALTER TABLE "forside_introduktion" ADD COLUMN "rich_heading" jsonb;
  ALTER TABLE "forside_introduktion" ADD COLUMN "rich_body" jsonb;
  ALTER TABLE "forside_introduktion_image_blocks" ADD CONSTRAINT "forside_introduktion_image_blocks_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "forside_introduktion_image_blocks" ADD CONSTRAINT "forside_introduktion_image_blocks_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forside_introduktion"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_items_children" ADD CONSTRAINT "navigation_items_children_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_items" ADD CONSTRAINT "navigation_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "forside_introduktion_image_blocks_order_idx" ON "forside_introduktion_image_blocks" USING btree ("_order");
  CREATE INDEX "forside_introduktion_image_blocks_parent_id_idx" ON "forside_introduktion_image_blocks" USING btree ("_parent_id");
  CREATE INDEX "forside_introduktion_image_blocks_image_idx" ON "forside_introduktion_image_blocks" USING btree ("image_id");
  CREATE INDEX "navigation_items_children_order_idx" ON "navigation_items_children" USING btree ("_order");
  CREATE INDEX "navigation_items_children_parent_id_idx" ON "navigation_items_children" USING btree ("_parent_id");
  CREATE INDEX "navigation_items_order_idx" ON "navigation_items" USING btree ("_order");
  CREATE INDEX "navigation_items_parent_id_idx" ON "navigation_items" USING btree ("_parent_id");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "media" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "forside_introduktion_image_blocks" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "navigation_items_children" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "navigation_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "navigation" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "media" CASCADE;
  DROP TABLE "forside_introduktion_image_blocks" CASCADE;
  DROP TABLE "navigation_items_children" CASCADE;
  DROP TABLE "navigation_items" CASCADE;
  DROP TABLE "navigation" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_media_fk";

  DROP INDEX "payload_locked_documents_rels_media_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "media_id";
  ALTER TABLE "forside_introduktion" DROP COLUMN "rich_heading";
  ALTER TABLE "forside_introduktion" DROP COLUMN "rich_body";
  DROP TYPE "public"."enum_forside_introduktion_image_blocks_width";
  DROP TYPE "public"."enum_forside_introduktion_image_blocks_align";`)
}
