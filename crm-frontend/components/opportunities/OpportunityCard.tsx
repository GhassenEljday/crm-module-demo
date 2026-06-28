import Link from 'next/link';
import { Opportunity } from '@/lib/types';
import { formatCurrency, formatDate } from '@/lib/utils';
import ProblemBadge from '@/components/ProblemBadge';
import Badge from '../Badge';

const OpportunityCard = ({
  opportunity,
}: {
  opportunity: Opportunity;
}) => {  const clientName =
    opportunity.client.type === 'COMPANY'
      ? opportunity.client.companyName
      : `${opportunity.client.firstName} ${opportunity.client.lastName}`;

  return (
    <Link href={`/opportunities/${opportunity.id}`}>
      <div className="bg-white border border-gray-200 rounded-xl p-5 hover:border-gray-400 hover:shadow-sm transition-all cursor-pointer">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <h3 className="font-medium text-gray-900 text-sm">
              {opportunity.title}
            </h3>
            <p className="text-xs text-gray-500 mt-0.5">{clientName}</p>
          </div>
          <ProblemBadge opportunity={opportunity} />
        </div>

        <div className="flex items-center justify-between">
          <span className="text-lg font-semibold text-gray-900">
            {formatCurrency(opportunity.amount)}
          </span>
          <div className="flex items-center gap-2">
            <Badge opportunity={opportunity} />
          </div>
        </div>

        <p className="text-xs text-gray-400 mt-3">
          Close: {formatDate(opportunity.expectedClose)}
        </p>
      </div>
    </Link>
  );
}

export default OpportunityCard;