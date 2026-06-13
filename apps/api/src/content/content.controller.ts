import { Controller, Get } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Controller('content')
export class ContentController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  async all() {
    const [settings, skills, projects, experience] = await Promise.all([
      this.prisma.siteSettings.findUnique({ where: { id: 1 } }),
      this.prisma.skill.findMany({ orderBy: [{ category: 'asc' }, { order: 'asc' }] }),
      this.prisma.project.findMany({ orderBy: [{ featured: 'desc' }, { order: 'asc' }] }),
      this.prisma.experience.findMany({ orderBy: { order: 'asc' } }),
    ]);
    return { settings, skills, projects, experience };
  }
}
