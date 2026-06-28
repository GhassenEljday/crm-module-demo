export type OpportunityStage =
  | 'LEAD'
  | 'QUALIFIED'
  | 'PROPOSAL'
  | 'NEGOTIATION'
  | 'WON'
  | 'LOST';

export type ClientType = 'COMPANY' | 'INDIVIDUAL';

export interface Client {
  id: string;
  type: ClientType;
  email?: string | null;
  phone?: string | null;
  companyName?: string | null;
  siret?: string | null;
  industry?: string | null;
  contactPerson?: string | null;
  firstName?: string | null;
  lastName?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Opportunity {
  id: string;
  title: string;
  amount: number;
  expectedClose: string;
  stage: OpportunityStage;
  notes?: string | null;
  createdAt: string;
  updatedAt: string;
  clientId: string;
  client: Client;
}

export interface PaginatedMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: PaginatedMeta;
}

export interface PipelineStageSummary {
  stage: OpportunityStage;
  count: number;
  totalAmount: number;
}

export interface PipelineSummary {
    totalPipelineValue: number;
    totalDeals: number;
    activeDeals: number;
    winRate: number;
    byStage: Record<OpportunityStage, { count: number; value: number }>;
  }

const CLOSED_STAGES: OpportunityStage[] = ['WON', 'LOST'];
const STAGNANT_DAYS = 14;

function isOpen(opportunity: Opportunity): boolean {
  return !CLOSED_STAGES.includes(opportunity.stage);
}

export function isOverdue(opportunity: Opportunity): boolean {
  if (!isOpen(opportunity)) return false;
  return new Date(opportunity.expectedClose) < new Date();
}

export function isStagnant(opportunity: Opportunity): boolean {
  if (!isOpen(opportunity)) return false;
  const daysSinceUpdate =
    (Date.now() - new Date(opportunity.updatedAt).getTime()) /
    (1000 * 60 * 60 * 24);
  return daysSinceUpdate >= STAGNANT_DAYS;
}
