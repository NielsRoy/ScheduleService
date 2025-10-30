import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateGroupScheduleMaterializedView1761331564626 implements MigrationInterface {

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE MATERIALIZED VIEW "group_schedule_view" AS
      SELECT
        gs."subjectGroupId",
        s."beginTime",
        s."endTime",
        d.name AS "day",
        c.number AS "classroom",
        b.number AS "building"
      FROM
        group_schedule gs
      LEFT JOIN
        schedule s ON s.id = gs."scheduleId"
      LEFT JOIN
        day d ON d.id = gs."dayId"
      LEFT JOIN
        classroom c ON c.id = gs."classroomId"
      LEFT JOIN
        building b ON b.id = c."buildingId";
    `);

    await queryRunner.query(`
      CREATE INDEX "idx_group_schedule_subjectGroupId"
      ON "group_schedule_view" ("subjectGroupId");
    `);
  
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DROP MATERIALIZED VIEW "group_schedule_view";
    `);
  }

}
