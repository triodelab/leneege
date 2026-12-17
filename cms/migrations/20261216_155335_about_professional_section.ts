import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "om_mig" ADD COLUMN "about_professional_heading" varchar DEFAULT 'Uddannelse og erfaring';
  ALTER TABLE "om_mig" ADD COLUMN "about_professional" jsonb;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "om_mig" DROP COLUMN "about_professional_heading";
  ALTER TABLE "om_mig" DROP COLUMN "about_professional";`)
}
