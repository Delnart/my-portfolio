import { Body, Controller, Get, Patch, UseGuards } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { AdminGuard } from '../auth/admin.guard';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateSettingsDto } from './dto';

@Controller('settings')
export class SettingsController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  get() {
    return this.prisma.siteSettings.findUnique({ where: { id: 1 } });
  }

  @Patch()
  @UseGuards(AdminGuard)
  update(@Body() dto: UpdateSettingsDto) {
    const data = dto as unknown as Prisma.SiteSettingsUpdateInput;
    const loc = (v?: { uk: string; en: string }) =>
      (v ?? { uk: '', en: '' }) as unknown as Prisma.InputJsonValue;
    return this.prisma.siteSettings.upsert({
      where: { id: 1 },
      update: data,
      create: {
        id: 1,
        name: loc(dto.name),
        nick: dto.nick ?? '',
        role: loc(dto.role),
        tagline: loc(dto.tagline),
        about: loc(dto.about),
        badges: (dto.badges ?? []) as unknown as Prisma.InputJsonValue,
        stats: (dto.stats ?? []) as unknown as Prisma.InputJsonValue,
        location: loc(dto.location),
        email: dto.email ?? '',
        github: dto.github ?? '',
        linkedin: dto.linkedin ?? '',
        telegram: dto.telegram ?? '',
        cvUrl: dto.cvUrl ?? '',
      },
    });
  }
}
