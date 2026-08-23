import { MigrationInterface, QueryRunner } from "typeorm";

export class InitialSchema1787517445356 implements MigrationInterface {
    name = 'InitialSchema1787517445356'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "temporary_tasks" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "name" varchar(255) NOT NULL, "description" text, "duration" integer NOT NULL, "level" integer, "earliest_start" float, "earliest_finish" float, "latest_start" float, "latest_finish" float, "total_margin" float, "free_margin" float, "is_critical" boolean NOT NULL DEFAULT (0), "project_id" integer NOT NULL, "status" varchar(20) NOT NULL DEFAULT ('TODO'), "progress" integer NOT NULL DEFAULT (0), CONSTRAINT "FK_9eecdb5b1ed8c7c2a1b392c28d4" FOREIGN KEY ("project_id") REFERENCES "projects" ("id") ON DELETE CASCADE ON UPDATE NO ACTION)`);
        await queryRunner.query(`INSERT INTO "temporary_tasks"("id", "name", "description", "duration", "level", "earliest_start", "earliest_finish", "latest_start", "latest_finish", "total_margin", "free_margin", "is_critical", "project_id") SELECT "id", "name", "description", "duration", "level", "earliest_start", "earliest_finish", "latest_start", "latest_finish", "total_margin", "free_margin", "is_critical", "project_id" FROM "tasks"`);
        await queryRunner.query(`DROP TABLE "tasks"`);
        await queryRunner.query(`ALTER TABLE "temporary_tasks" RENAME TO "tasks"`);
        await queryRunner.query(`CREATE TABLE "temporary_projects" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "name" varchar(255) NOT NULL, "description" text, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')), "start_date" date)`);
        await queryRunner.query(`INSERT INTO "temporary_projects"("id", "name", "description", "created_at", "updated_at") SELECT "id", "name", "description", "created_at", "updated_at" FROM "projects"`);
        await queryRunner.query(`DROP TABLE "projects"`);
        await queryRunner.query(`ALTER TABLE "temporary_projects" RENAME TO "projects"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "projects" RENAME TO "temporary_projects"`);
        await queryRunner.query(`CREATE TABLE "projects" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "name" varchar(255) NOT NULL, "description" text, "created_at" datetime NOT NULL DEFAULT (datetime('now')), "updated_at" datetime NOT NULL DEFAULT (datetime('now')))`);
        await queryRunner.query(`INSERT INTO "projects"("id", "name", "description", "created_at", "updated_at") SELECT "id", "name", "description", "created_at", "updated_at" FROM "temporary_projects"`);
        await queryRunner.query(`DROP TABLE "temporary_projects"`);
        await queryRunner.query(`ALTER TABLE "tasks" RENAME TO "temporary_tasks"`);
        await queryRunner.query(`CREATE TABLE "tasks" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "name" varchar(255) NOT NULL, "description" text, "duration" integer NOT NULL, "level" integer, "earliest_start" float, "earliest_finish" float, "latest_start" float, "latest_finish" float, "total_margin" float, "free_margin" float, "is_critical" boolean NOT NULL DEFAULT (0), "project_id" integer NOT NULL, CONSTRAINT "FK_9eecdb5b1ed8c7c2a1b392c28d4" FOREIGN KEY ("project_id") REFERENCES "projects" ("id") ON DELETE CASCADE ON UPDATE NO ACTION)`);
        await queryRunner.query(`INSERT INTO "tasks"("id", "name", "description", "duration", "level", "earliest_start", "earliest_finish", "latest_start", "latest_finish", "total_margin", "free_margin", "is_critical", "project_id") SELECT "id", "name", "description", "duration", "level", "earliest_start", "earliest_finish", "latest_start", "latest_finish", "total_margin", "free_margin", "is_critical", "project_id" FROM "temporary_tasks"`);
        await queryRunner.query(`DROP TABLE "temporary_tasks"`);
    }

}
