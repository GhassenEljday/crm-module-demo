import { IsEnum, IsOptional, IsInt, Min } from 'class-validator';
import { OpportunityStage, ClientType } from '@prisma/client';
import { Type } from 'class-transformer';

export class QueryOpportunityDto {
  @IsOptional()
  @IsEnum(OpportunityStage)
  stage?: OpportunityStage;

  @IsOptional()
  @IsEnum(ClientType)
  clientType?: ClientType;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number = 1;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  limit?: number = 20;
}