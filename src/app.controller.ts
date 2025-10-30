import { Controller } from '@nestjs/common';
import { AppService } from './app.service';
import { MessagePattern, Payload } from '@nestjs/microservices';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @MessagePattern('get_subject_groups_by_plan_subject_id_list')
  getSubjectGroupsByPlanSubjectIdList(@Payload() planSubjectIds: number[]) {
    return this.appService.getSubjectGroupsByPlanSubjectIdList(planSubjectIds);
  }

}
