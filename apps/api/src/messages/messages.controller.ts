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
import { IsEmail, IsOptional, IsString, MaxLength, MinLength } from 'class-validator';
import { AdminGuard } from '../auth/admin.guard';
import { PrismaService } from '../prisma/prisma.service';

class CreateMessageDto {
  @IsString() @MinLength(1) @MaxLength(100)
  name!: string;

  @IsEmail()
  email!: string;

  @IsString() @MinLength(5) @MaxLength(4000)
  message!: string;

  @IsOptional() @IsString()
  company?: string;
}

@Controller('messages')
export class MessagesController {
  constructor(private readonly prisma: PrismaService) {}

  @Post()
  async create(@Body() dto: CreateMessageDto) {
    if (dto.company) return { ok: true };
    const saved = await this.prisma.contactMessage.create({
      data: { name: dto.name, email: dto.email, message: dto.message },
    });
    return { ok: true, id: saved.id };
  }

  @Get()
  @UseGuards(AdminGuard)
  list() {
    return this.prisma.contactMessage.findMany({ orderBy: { createdAt: 'desc' } });
  }

  @Patch(':id/read')
  @UseGuards(AdminGuard)
  markRead(@Param('id', ParseIntPipe) id: number) {
    return this.prisma.contactMessage.update({ where: { id }, data: { read: true } });
  }

  @Delete(':id')
  @UseGuards(AdminGuard)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.prisma.contactMessage.delete({ where: { id } });
  }
}
