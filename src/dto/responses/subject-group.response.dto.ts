// export class SubjectGroupResponseDto {
//   planSubjectId: number;
//   groups: {
//     subjectGroupId: number;
//     group: string;
//     teacher: string;
//     schedules: {
//       day: string;
//       beginTime: string;
//       endTime: string;
//       classroom: number;
//       building: number;
//     } []
//   } []
// }

export class ScheduleDto {
  day: string;
  beginTime: string;
  endTime: string;
  classroom: number;
  building: number;
}

export class GroupDto {
  subjectGroupId: number;
  group: string;
  teacher: string;
  schedules: ScheduleDto[];
}

export class SubjectGroupResponseDto {
  planSubjectId: number;
  groups: GroupDto[];
}