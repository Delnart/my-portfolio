import { Module } from '@nestjs/common';
import { ContentController } from './content.controller';
import { ExperienceController } from './experience.controller';
import { ProjectsController } from './projects.controller';
import { SettingsController } from './settings.controller';
import { SkillsController } from './skills.controller';

@Module({
  controllers: [
    ContentController,
    SettingsController,
    SkillsController,
    ProjectsController,
    ExperienceController,
  ],
})
export class ContentModule {}
