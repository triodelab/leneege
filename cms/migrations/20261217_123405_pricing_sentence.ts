import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "priser" ADD COLUMN "price_sentence" varchar DEFAULT 'Første konsultation varer {{FIRST_VISIT_MINUTES}} minutter og koster {{FIRST_VISIT_PRICE}} kroner.';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "priser" DROP COLUMN "price_sentence";`)
}
