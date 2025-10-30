import { ViewEntity, Column, PrimaryColumn, ManyToOne, JoinColumn, ViewColumn } from 'typeorm';
import { SubjectGroup } from './subject-group.entity';

@ViewEntity({
  name: 'group_schedule_view', // El nombre exacto de tu vista
})
export class GroupScheduleView {

  @ViewColumn({ name: 'subjectGroupId' })
  subjectGroupId: number;

  @ViewColumn()
  beginTime: string;

  @ViewColumn()
  endTime: string;

  @ViewColumn()
  day: string;

  @ViewColumn()
  classroom: number;

  @ViewColumn()
  building: number;

  // --- Relación inversa ---
  // Esto le permite a TypeORM unir SubjectGroup con esta vista
  @ManyToOne(() => SubjectGroup, (sg) => sg.scheduleDetails)
  @JoinColumn({ name: 'subjectGroupId' })
  subjectGroup: SubjectGroup;
}