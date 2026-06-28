import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateOpportunityDto } from './dto/create-opportunity.dto';
import { UpdateOpportunityDto } from './dto/update-opportunity.dto';
import { QueryOpportunityDto } from './dto/query-opportunity.dto';

@Injectable()
export class OpportunitiesService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateOpportunityDto) {
    return this.prisma.opportunity.create({
      data: {
        ...dto,
        amount: dto.amount,
        expectedClose: new Date(dto.expectedClose),
      },
      include: { client: true },
    });
  }

  async findAll(query: QueryOpportunityDto) {
    const { stage, clientType, page = 1, limit = 20 } = query;
    const skip = (page - 1) * limit;

    const where: any = {};
    if (stage) where.stage = stage;
    if (clientType) where.client = { type: clientType };

    const [data, total] = await Promise.all([
      this.prisma.opportunity.findMany({
        where,
        include: { client: true },
        skip,
        take: limit,
        orderBy: { expectedClose: 'asc' },
      }),
      this.prisma.opportunity.count({ where }),
    ]);

    return {
      data,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: string) {
    const opportunity = await this.prisma.opportunity.findUnique({
      where: { id },
      include: { client: true },
    });
    if (!opportunity) throw new NotFoundException('Opportunity not found');
    return opportunity;
  }

  async update(id: string, dto: UpdateOpportunityDto) {
    await this.findOne(id);
    return this.prisma.opportunity.update({
      where: { id },
      data: {
        ...dto,
        ...(dto.expectedClose && { expectedClose: new Date(dto.expectedClose) }),
      },
      include: { client: true },
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.opportunity.delete({ where: { id } });
  }
}