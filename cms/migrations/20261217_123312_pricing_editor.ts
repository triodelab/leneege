import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_priser_layout" AS ENUM('columns', 'stacked');
  CREATE TABLE "priser" (
   "id" serial PRIMARY KEY NOT NULL,
   "layout" "enum_priser_layout" DEFAULT 'columns',
   "first_title" varchar DEFAULT 'Første konsultation',
   "first_body" jsonb,
   "next_title" varchar DEFAULT 'Videre forløb',
   "next_body" jsonb,
   "booking_label" varchar DEFAULT 'Book',
   "booking_url" varchar DEFAULT 'https://vanloese-kropsterapi.planway.com/',
   "note" jsonb,
   "updated_at" timestamp(3) with time zone,
   "created_at" timestamp(3) with time zone
  );
  `)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "priser" CASCADE;
  DROP TYPE "public"."enum_priser_layout";`)
}
