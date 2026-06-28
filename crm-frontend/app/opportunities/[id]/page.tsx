'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { Opportunity } from '@/lib/types';
import { getOpportunity } from '@/lib/api';
import OpportunityForm from '@/components/forms/OpportunityForm';
import Spinner from '@/components/Spinner';
import ErrorMessage from '@/components/ErrorMessage';

const EditOpportunityPage = () => {
  const { id } = useParams();
  const [opportunity, setOpportunity] = useState<Opportunity | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getOpportunity(id as string)
      .then(setOpportunity)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Spinner />;
  if (error) return <ErrorMessage message={error} />;
  if (!opportunity) return null;

  return <OpportunityForm opportunity={opportunity} />;
};

export default EditOpportunityPage;