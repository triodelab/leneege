import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "behandling_kropsterapi" ADD COLUMN "widgetb6f929c_text" jsonb;
  ALTER TABLE "behandling_kropsterapi" ADD COLUMN "widget493ed97_text" jsonb;
  ALTER TABLE "behandling_traumeterapi" ADD COLUMN "widgete102585_text" jsonb;
  ALTER TABLE "behandling_traumeterapi" ADD COLUMN "widget0c2365a_text" jsonb;
  ALTER TABLE "behandling_se_terapi" ADD COLUMN "widgetb15e6f3_text" jsonb;
  ALTER TABLE "behandling_se_terapi" ADD COLUMN "widget5520b20_text" jsonb;
  ALTER TABLE "behandling_smertebehandling" ADD COLUMN "widgetd962acf_text" jsonb;
  ALTER TABLE "behandling_smertebehandling" ADD COLUMN "widget7db2076_text" jsonb;
  ALTER TABLE "behandling_ptsd_behandling" ADD COLUMN "widgetde14805_text" jsonb;
  ALTER TABLE "behandling_ptsd_behandling" ADD COLUMN "widget64e8b0b_text" jsonb;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "behandling_kropsterapi" DROP COLUMN "widgetb6f929c_text";
  ALTER TABLE "behandling_kropsterapi" DROP COLUMN "widget493ed97_text";
  ALTER TABLE "behandling_traumeterapi" DROP COLUMN "widgete102585_text";
  ALTER TABLE "behandling_traumeterapi" DROP COLUMN "widget0c2365a_text";
  ALTER TABLE "behandling_se_terapi" DROP COLUMN "widgetb15e6f3_text";
  ALTER TABLE "behandling_se_terapi" DROP COLUMN "widget5520b20_text";
  ALTER TABLE "behandling_smertebehandling" DROP COLUMN "widgetd962acf_text";
  ALTER TABLE "behandling_smertebehandling" DROP COLUMN "widget7db2076_text";
  ALTER TABLE "behandling_ptsd_behandling" DROP COLUMN "widgetde14805_text";
  ALTER TABLE "behandling_ptsd_behandling" DROP COLUMN "widget64e8b0b_text";`)
}
