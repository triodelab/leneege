import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "konsultation" (
   "id" serial PRIMARY KEY NOT NULL,
   "first_visit_minutes" numeric DEFAULT 60 NOT NULL,
   "first_visit_price_dkk" numeric DEFAULT 1080 NOT NULL,
   "updated_at" timestamp(3) with time zone,
   "created_at" timestamp(3) with time zone
  );
  `)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "konsultation" CASCADE;`)
}
