import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "kontaktoplysninger" (
   "id" serial PRIMARY KEY NOT NULL,
   "phone" varchar DEFAULT '+45 27 50 92 62' NOT NULL,
   "address" varchar DEFAULT 'Vanløse Kropsterapi
  Jernbane Allé 34, st.
  2720 Vanløse' NOT NULL,
   "email" varchar DEFAULT 'lene@vanloesekropsterapi.dk' NOT NULL,
   "updated_at" timestamp(3) with time zone,
   "created_at" timestamp(3) with time zone
  );

  ALTER TABLE "forside_introduktion" ALTER COLUMN "faq_contact_label" SET DEFAULT 'Book en tid';
  ALTER TABLE "forside_introduktion" ALTER COLUMN "faq_contact_url" SET DEFAULT 'https://vanloese-kropsterapi.planway.com/';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "kontaktoplysninger" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "kontaktoplysninger" CASCADE;
  ALTER TABLE "forside_introduktion" ALTER COLUMN "faq_contact_label" SET DEFAULT 'Kontakt mig i dag';
  ALTER TABLE "forside_introduktion" ALTER COLUMN "faq_contact_url" SET DEFAULT '/kontakt/';`)
}
