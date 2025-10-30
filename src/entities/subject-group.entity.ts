import { Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn, Unique } from "typeorm";
import { Teacher } from "./teacher.entity";
import { GroupScheduleView } from "./group-schedule-view.entity";

@Entity()
@Unique(["planSubjectId","group"])
export class SubjectGroup {
  
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    default: 0,
  })
  spots: number;

  @Column()
  group: string;

  @ManyToOne(
    () => Teacher,
    { nullable: false, onDelete: "CASCADE" }
  )
  teacher: Teacher;

  @Column()
  planSubjectId: number;

  @OneToMany(
    () => GroupScheduleView,
    (view) => view.subjectGroup
  )
  scheduleDetails: GroupScheduleView[];
}