import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "om_mig" ADD COLUMN "about_portrait_id" integer;
  ALTER TABLE "om_mig" ADD CONSTRAINT "om_mig_about_portrait_id_media_id_fk" FOREIGN KEY ("about_portrait_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "om_mig_about_portrait_idx" ON "om_mig" USING btree ("about_portrait_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "om_mig" DROP CONSTRAINT "om_mig_about_portrait_id_media_id_fk";

  DROP INDEX "om_mig_about_portrait_idx";
  ALTER TABLE "om_mig" DROP COLUMN "about_portrait_id";`)
}
