import { Injectable } from '@nestjs/common';
import { ScheduleDto, SubjectGroupResponseDto } from './dto/responses/subject-group.response.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { SubjectGroup } from './entities/subject-group.entity';
import { Repository } from 'typeorm';

@Injectable()
export class AppService {
  
  constructor(
    @InjectRepository(SubjectGroup)
    private readonly subjectGroupRepository: Repository<SubjectGroup>,
  ) {}

  async getSubjectGroupsByPlanSubjectIdList(planSubjectIds: number[]): Promise<SubjectGroupResponseDto[]> {
    if (!planSubjectIds || planSubjectIds.length === 0) {
      return [];
    }
    const subjectGroups = await this.subjectGroupRepository
      .createQueryBuilder('subjectGroup')
      .leftJoinAndSelect('subjectGroup.teacher', 'teacher')
      .leftJoinAndSelect('subjectGroup.scheduleDetails', 'scheduleDetails')
      .where('subjectGroup.planSubjectId IN (:...planSubjectIds)', {
        planSubjectIds,
      })
      .getMany();
    const planSubjectsMap = new Map<number, SubjectGroupResponseDto>();

    for (const sg of subjectGroups) {
      
      if (!planSubjectsMap.has(sg.planSubjectId)) {
        planSubjectsMap.set(sg.planSubjectId, {
          planSubjectId: sg.planSubjectId,
          groups: [],
        });
      }

      const planEntry = planSubjectsMap.get(sg.planSubjectId);

      const scheduleDtos: ScheduleDto[] = sg.scheduleDetails.map(gs => ({
        day: gs.day,
        beginTime: gs.beginTime,
        endTime: gs.endTime,
        classroom: gs.classroom,
        building: gs.building,
      }));

      planEntry?.groups.push({
        subjectGroupId: sg.id,
        spots: sg.spots,
        group: sg.group,
        teacher: sg.teacher.name,
        schedules: scheduleDtos,
      });
    }

    return Array.from(planSubjectsMap.values());
  }
}
