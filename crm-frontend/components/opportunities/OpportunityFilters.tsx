'use client';

import { OpportunityStage } from '@/lib/types';

interface Props {
  stage: string;
  clientType: string;
  onStageChange: (v: string) => void;
  onClientTypeChange: (v: string) => void;
}

const stages: OpportunityStage[] = [
  'LEAD', 'QUALIFIED', 'PROPOSAL', 'NEGOTIATION', 'WON', 'LOST',
];

 const OpportunityFilters = ({
  stage,
  clientType,
  onStageChange,
  onClientTypeChange,
}: Props) => {
  return (
    <div className="flex gap-3 flex-wrap">
      <select
        value={stage}
        onChange={e => onStageChange(e.target.value)}
        className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-900"
      >
        <option value="">All stages</option>
        {stages.map(s => (
          <option key={s} value={s}>
            {s.charAt(0) + s.slice(1).toLowerCase()}
          </option>
        ))}
      </select>

      <select
        value={clientType}
        onChange={e => onClientTypeChange(e.target.value)}
        className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-900"
      >
        <option value="">All clients</option>
        <option value="COMPANY">Company</option>
        <option value="INDIVIDUAL">Individual</option>
      </select>
    </div>
  );
}

export default OpportunityFilters;