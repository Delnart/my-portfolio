import { Type } from 'class-transformer';
import {
  IsArray,
  IsBoolean,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  Matches,
  ValidateNested,
} from 'class-validator';

export class LocalizedDto {
  @IsString()
  uk!: string;

  @IsString()
  en!: string;
}

export class StatDto {
  @IsString() value!: string;
  @ValidateNested() @Type(() => LocalizedDto) label!: LocalizedDto;
}

export class UpdateSettingsDto {
  @IsOptional() @ValidateNested() @Type(() => LocalizedDto) name?: LocalizedDto;
  @IsOptional() @IsString() nick?: string;
  @IsOptional() @ValidateNested() @Type(() => LocalizedDto) role?: LocalizedDto;
  @IsOptional() @ValidateNested() @Type(() => LocalizedDto) tagline?: LocalizedDto;
  @IsOptional() @ValidateNested() @Type(() => LocalizedDto) about?: LocalizedDto;
  @IsOptional() @IsArray() @ValidateNested({ each: true }) @Type(() => LocalizedDto)
  badges?: LocalizedDto[];
  @IsOptional() @IsArray() @ValidateNested({ each: true }) @Type(() => StatDto)
  stats?: StatDto[];
  @IsOptional() @ValidateNested() @Type(() => LocalizedDto) location?: LocalizedDto;
  @IsOptional() @IsString() email?: string;
  @IsOptional() @IsString() github?: string;
  @IsOptional() @IsString() linkedin?: string;
  @IsOptional() @IsString() telegram?: string;
  @IsOptional() @IsString() cvUrl?: string;
}

export class CreateSkillDto {
  @IsString() name!: string;
  @IsIn(['languages', 'frameworks', 'tools']) category!: string;
  @IsOptional() @IsInt() order?: number;
}

export class UpdateSkillDto {
  @IsOptional() @IsString() name?: string;
  @IsOptional() @IsIn(['languages', 'frameworks', 'tools']) category?: string;
  @IsOptional() @IsInt() order?: number;
}

export class CreateProjectDto {
  @Matches(/^[a-z0-9-]+$/, { message: 'slug: лише латиниця в нижньому регістрі, цифри та дефіс' })
  slug!: string;

  @ValidateNested() @Type(() => LocalizedDto) title!: LocalizedDto;
  @ValidateNested() @Type(() => LocalizedDto) summary!: LocalizedDto;
  @ValidateNested() @Type(() => LocalizedDto) description!: LocalizedDto;

  @IsOptional() @IsString() year?: string;
  @IsArray() @IsString({ each: true }) tech!: string[];
  @IsOptional() @IsString() githubUrl?: string;
  @IsOptional() @IsString() demoUrl?: string;
  @IsOptional() @IsString() coverImage?: string;
  @IsOptional() @IsArray() @IsString({ each: true }) images?: string[];
  @IsOptional() @IsBoolean() featured?: boolean;
  @IsOptional() @IsInt() order?: number;
}

export class UpdateProjectDto {
  @IsOptional()
  @Matches(/^[a-z0-9-]+$/, { message: 'slug: лише латиниця в нижньому регістрі, цифри та дефіс' })
  slug?: string;

  @IsOptional() @ValidateNested() @Type(() => LocalizedDto) title?: LocalizedDto;
  @IsOptional() @ValidateNested() @Type(() => LocalizedDto) summary?: LocalizedDto;
  @IsOptional() @ValidateNested() @Type(() => LocalizedDto) description?: LocalizedDto;

  @IsOptional() @IsString() year?: string;
  @IsOptional() @IsArray() @IsString({ each: true }) tech?: string[];
  @IsOptional() @IsString() githubUrl?: string;
  @IsOptional() @IsString() demoUrl?: string;
  @IsOptional() @IsString() coverImage?: string;
  @IsOptional() @IsArray() @IsString({ each: true }) images?: string[];
  @IsOptional() @IsBoolean() featured?: boolean;
  @IsOptional() @IsInt() order?: number;
}

export class CreateExperienceDto {
  @IsIn(['work', 'education']) kind!: string;
  @ValidateNested() @Type(() => LocalizedDto) title!: LocalizedDto;
  @ValidateNested() @Type(() => LocalizedDto) organization!: LocalizedDto;
  @IsString() period!: string;
  @ValidateNested() @Type(() => LocalizedDto) description!: LocalizedDto;
  @IsOptional() @IsInt() order?: number;
}

export class UpdateExperienceDto {
  @IsOptional() @IsIn(['work', 'education']) kind?: string;
  @IsOptional() @ValidateNested() @Type(() => LocalizedDto) title?: LocalizedDto;
  @IsOptional() @ValidateNested() @Type(() => LocalizedDto) organization?: LocalizedDto;
  @IsOptional() @IsString() period?: string;
  @IsOptional() @ValidateNested() @Type(() => LocalizedDto) description?: LocalizedDto;
  @IsOptional() @IsInt() order?: number;
}
