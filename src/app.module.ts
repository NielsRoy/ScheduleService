import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { envs } from './config/env';
import { Building } from './entities/building.entity';
import { Classroom } from './entities/classroom.entity';
import { Day } from './entities/day.entity';
import { GroupSchedule } from './entities/group-schedule.entity';
import { Schedule } from './entities/schedule.entity';
import { SubjectGroup } from './entities/subject-group.entity';
import { Teacher } from './entities/teacher.entity';
import { GroupScheduleView } from './entities/group-schedule-view.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      ssl: envs.state === 'production',
      extra: {
        ssl: envs.state === 'production'
        ? { rejectUnauthorized: false }
        : false
      },
      type: 'postgres',
      host: envs.dbHost,
      port: envs.dbPort,
      username: envs.dbUsername,
      password: envs.dbPassword,
      database: envs.dbName,
      autoLoadEntities: true,
    }),
    TypeOrmModule.forFeature([
      Building,
      Classroom,
      Day,
      GroupSchedule,
      Schedule,
      SubjectGroup,
      Teacher,
      GroupScheduleView,
    ])
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
