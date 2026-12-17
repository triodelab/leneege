import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "om_mig" ADD COLUMN "widget98f7e9c_text" jsonb;
  ALTER TABLE "om_mig" ADD COLUMN "widget7cea34e_text" jsonb;
  ALTER TABLE "om_mig" ADD COLUMN "widget5029b0d_text" jsonb;
  ALTER TABLE "om_mig" ADD COLUMN "widget4c097e4_text" jsonb;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "om_mig" DROP COLUMN "widget98f7e9c_text";
  ALTER TABLE "om_mig" DROP COLUMN "widget7cea34e_text";
  ALTER TABLE "om_mig" DROP COLUMN "widget5029b0d_text";
  ALTER TABLE "om_mig" DROP COLUMN "widget4c097e4_text";`)
}
