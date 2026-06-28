import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { OpportunityStage } from '@prisma/client';

@Injectable()
export class PipelineService {
  constructor(private prisma: PrismaService) {}

  getSummary = async () => {
    const opportunities = await this.prisma.opportunity.findMany();

    const activeStages: OpportunityStage[] = [
      'LEAD', 'QUALIFIED', 'PROPOSAL', 'NEGOTIATION',
    ];

    const active = opportunities.filter(o => activeStages.includes(o.stage));
    const won = opportunities.filter(o => o.stage === 'WON');
    const lost = opportunities.filter(o => o.stage === 'LOST');

    const totalPipelineValue = active.reduce(
      (sum, o) => sum + Number(o.amount), 0
    );

    const byStage = Object.fromEntries(
      Object.values(OpportunityStage).map(stage => [
        stage,
        {
          count: opportunities.filter(o => o.stage === stage).length,
          value: opportunities
            .filter(o => o.stage === stage)
            .reduce((sum, o) => sum + Number(o.amount), 0),
        },
      ])
    );

    const totalClosed = won.length + lost.length;
    const winRate = totalClosed > 0
      ? Math.round((won.length / totalClosed) * 100)
      : 0;

    return {
      totalPipelineValue,
      totalDeals: opportunities.length,
      activeDeals: active.length,
      byStage,
      winRate,
    };
  };
}