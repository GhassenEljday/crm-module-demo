'use client';

import { useEffect, useState } from 'react';
import { PipelineSummary, OpportunityStage } from '@/lib/types';
import { getPipelineSummary } from '@/lib/api';
import { formatCurrency } from '@/lib/utils';
import Spinner from '@/components/Spinner';
import ErrorMessage from '@/components/ErrorMessage';

const stageColors: Record<string, string> = {
  LEAD: 'bg-gray-100 text-gray-600',
  QUALIFIED: 'bg-blue-100 text-blue-700',
  PROPOSAL: 'bg-purple-100 text-purple-700',
  NEGOTIATION: 'bg-yellow-100 text-yellow-700',
  WON: 'bg-green-100 text-green-700',
  LOST: 'bg-red-100 text-red-700',
};

const stages: OpportunityStage[] = [
  'LEAD', 'QUALIFIED', 'PROPOSAL', 'NEGOTIATION', 'WON', 'LOST',
];

const PipelinePage = () => {
  const [summary, setSummary] = useState<PipelineSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getPipelineSummary()
      .then(setSummary)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner />;
  if (error) return <ErrorMessage message={error} />;
  if (!summary) return null;

  return (
    <div>
      <h1 className="text-2xl font-semibold text-white mb-6">Pipeline</h1>

      {/* Top 3 numbers */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <p className="text-xs text-gray-400 mb-1">Total pipeline value</p>
          <p className="text-2xl font-bold text-gray-900">
            {formatCurrency(summary.totalPipelineValue)}
          </p>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <p className="text-xs text-gray-400 mb-1">Active deals</p>
          <p className="text-2xl font-bold text-gray-900">
            {summary.activeDeals}
            <span className="text-sm font-normal text-gray-400 ml-1">
              / {summary.totalDeals} total
            </span>
          </p>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <p className="text-xs text-gray-400 mb-1">Win rate</p>
          <p className="text-2xl font-bold text-gray-900">
            {summary.winRate}%
          </p>
        </div>
      </div>

      {/* Stage breakdown */}
      <div className="bg-white border border-gray-200 rounded-xl p-6">
        <h2 className="text-sm font-semibold text-gray-900 mb-4">
          Breakdown by stage
        </h2>
        <div className="space-y-3">
          {stages.map(stage => {
            const data = summary.byStage[stage];
            const maxCount = Math.max(
              ...stages.map(s => summary.byStage[s]?.count || 0)
            );
            const width = maxCount > 0
              ? Math.round((data?.count / maxCount) * 100)
              : 0;

            return (
              <div key={stage} className="flex items-center gap-4">
                <span
                  className={`text-xs px-2 py-0.5 rounded font-medium w-28 text-center ${stageColors[stage]}`}
                >
                  {stage.charAt(0) + stage.slice(1).toLowerCase()}
                </span>
                <div className="flex-1 bg-gray-100 rounded-full h-2">
                  <div
                    className="bg-gray-900 h-2 rounded-full transition-all"
                    style={{ width: `${width}%` }}
                  />
                </div>
                <span className="text-xs text-gray-500 w-6 text-right">
                  {data?.count || 0}
                </span>
                <span className="text-xs text-gray-400 w-24 text-right">
                  {formatCurrency(data?.value || 0)}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default PipelinePage;