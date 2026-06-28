import {
    Client,
    Opportunity,
    PaginatedResponse,
    PipelineSummary,
  } from './types';
  
  const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';
  
  async function fetcher<T>(path: string, options?: RequestInit): Promise<T> {
    const res = await fetch(`${BASE_URL}${path}`, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    });
  
    if (!res.ok) {
      const error = await res.json().catch(() => ({}));
      throw new Error(error.message || 'Something went wrong');
    }
  
    return res.json();
  }
  
  export const getOpportunities = (params?: Record<string, string>) => {
    const query = params ? '?' + new URLSearchParams(params).toString() : '';
    return fetcher<PaginatedResponse<Opportunity>>(`/opportunities${query}`);
  };
  
  export const getOpportunity = (id: string) =>
    fetcher<Opportunity>(`/opportunities/${id}`);
  
  export const createOpportunity = (data: unknown) =>
    fetcher<Opportunity>('/opportunities', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  
  export const updateOpportunity = (id: string, data: unknown) =>
    fetcher<Opportunity>(`/opportunities/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    });
  
  export const deleteOpportunity = (id: string) =>
    fetcher(`/opportunities/${id}`, { method: 'DELETE' });
  
  export const getClients = () => fetcher<Client[]>('/clients');
  
  export const getClient = (id: string) => fetcher<Client>(`/clients/${id}`);
  
  export const createClient = (data: unknown) =>
    fetcher<Client>('/clients', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  
  export const updateClient = (id: string, data: unknown) =>
    fetcher<Client>(`/clients/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    });
  
  export const getPipelineSummary = () =>
    fetcher<PipelineSummary>('/pipeline/summary');