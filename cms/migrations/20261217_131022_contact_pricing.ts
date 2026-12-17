import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "priser" ALTER COLUMN "price_sentence" SET DEFAULT '{{FIRST_VISIT_MINUTES}} minutter · {{FIRST_VISIT_PRICE}} kr.';
  ALTER TABLE "priser" ALTER COLUMN "next_title" SET DEFAULT 'Opfølgende konsultation';
  ALTER TABLE "priser" ALTER COLUMN "booking_label" SET DEFAULT 'Book en tid →';
  ALTER TABLE "konsultation" ALTER COLUMN "first_visit_price_dkk" SET DEFAULT 1130;
  ALTER TABLE "side_kontakt" ADD COLUMN "contact_details" jsonb;
  ALTER TABLE "priser" ADD COLUMN "next_price_sentence" varchar DEFAULT '75 minutter · 1.550 kr.';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "priser" ALTER COLUMN "price_sentence" SET DEFAULT 'Første konsultation varer {{FIRST_VISIT_MINUTES}} minutter og koster {{FIRST_VISIT_PRICE}} kroner.';
  ALTER TABLE "priser" ALTER COLUMN "next_title" SET DEFAULT 'Videre forløb';
  ALTER TABLE "priser" ALTER COLUMN "booking_label" SET DEFAULT 'Book';
  ALTER TABLE "konsultation" ALTER COLUMN "first_visit_price_dkk" SET DEFAULT 1080;
  ALTER TABLE "side_kontakt" DROP COLUMN "contact_details";
  ALTER TABLE "priser" DROP COLUMN "next_price_sentence";`)
}
