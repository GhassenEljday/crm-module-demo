'use client';

import { useEffect, useState } from 'react';
import { Opportunity } from '@/lib/types';
import { getOpportunities } from '@/lib/api';
import OpportunityCard from '@/components/opportunities/OpportunityCard';
import OpportunityFilters from '@/components/opportunities/OpportunityFilters';
import Spinner from '@/components/Spinner';
import ErrorMessage from '@/components/ErrorMessage';
import EmptyState from '@/components/EmptyState';
import Button from '@/components/Button';
import { useRouter } from 'next/navigation';

 const OpportunitiesPage = () => {
  const router = useRouter();

  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [stage, setStage] = useState('');
  const [clientType, setClientType] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const params: Record<string, string> = { page: String(page) };
    if (stage) params.stage = stage;
    if (clientType) params.clientType = clientType;

    setLoading(true);
    
    getOpportunities(params)
      .then(res => {
        setOpportunities(res.data);
        setTotalPages(res.meta.totalPages);
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [stage, clientType, page]);

  const handleStageChange = (v: string) => { setStage(v); setPage(1); };
  const handleClientTypeChange = (v: string) => { setClientType(v); setPage(1); };

  return (
    <div>
      <div className="flex items-center justify-between mb-6 ">
        <h1 className="text-2xl font-semibold text-white">Opportunities</h1>

        <Button 
        label='+ New opportunity'
        action={() => router.push('/opportunities/new')}
        variant='primary'
        />
      </div>

      <div className="mb-6">
        <OpportunityFilters
          stage={stage}
          clientType={clientType}
          onStageChange={handleStageChange}
          onClientTypeChange={handleClientTypeChange}
        />
      </div>

      {error && <ErrorMessage message={error} />}

      {loading ? (
        <Spinner />
      ) : opportunities.length === 0 ? (
        <EmptyState />
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {opportunities.map(o => (
              <OpportunityCard key={o.id} opportunity={o} />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-3 mt-8">
              <button
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
                className="text-sm px-4 py-2 border border-gray-200 rounded-lg disabled:opacity-40 hover:bg-gray-50 transition-colors"
              >
                Previous
              </button>
              <span className="text-sm text-gray-500">
                {page} / {totalPages}
              </span>
              <button
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="text-sm px-4 py-2 border border-gray-200 rounded-lg disabled:opacity-40 hover:bg-gray-50 transition-colors"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default OpportunitiesPage;