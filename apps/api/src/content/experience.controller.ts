import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { AdminGuard } from '../auth/admin.guard';
import { PrismaService } from '../prisma/prisma.service';
import { CreateExperienceDto, UpdateExperienceDto } from './dto';

@Controller('experience')
export class ExperienceController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  list() {
    return this.prisma.experience.findMany({ orderBy: { order: 'asc' } });
  }

  @Post()
  @UseGuards(AdminGuard)
  create(@Body() dto: CreateExperienceDto) {
    return this.prisma.experience.create({
      data: {
        ...dto,
        title: dto.title as unknown as Prisma.InputJsonValue,
        organization: dto.organization as unknown as Prisma.InputJsonValue,
        description: dto.description as unknown as Prisma.InputJsonValue,
        order: dto.order ?? 0,
      },
    });
  }

  @Patch(':id')
  @UseGuards(AdminGuard)
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateExperienceDto) {
    return this.prisma.experience.update({
      where: { id },
      data: dto as unknown as Prisma.ExperienceUpdateInput,
    });
  }

  @Delete(':id')
  @UseGuards(AdminGuard)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.prisma.experience.delete({ where: { id } });
  }
}
