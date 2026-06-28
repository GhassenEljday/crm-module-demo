import { IsEnum, IsOptional, IsString, IsNumber, IsDateString } from 'class-validator';
import { OpportunityStage } from '@prisma/client';
import { Type } from 'class-transformer';

export class CreateOpportunityDto {
  @IsString()
  title: string;

  @Type(() => Number)
  @IsNumber()
  amount: number;

  @IsDateString()
  expectedClose: string;

  @IsEnum(OpportunityStage)
  stage: OpportunityStage;

  @IsOptional()
  @IsString()
  notes?: string;

  @IsString()
  clientId: string;
}