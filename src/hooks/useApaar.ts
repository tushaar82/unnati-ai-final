import { useState, useCallback } from 'react';
import type { ApaarEntry } from '@/types';
import { apaarApi } from '@/api/demoApi';

export const useApaar = () => {
  const [entries, setEntries] = useState<ApaarEntry[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [validationResult, setValidationResult] = useState<{
    valid: number;
    invalid: number;
    errors: string[];
  } | null>(null);

  const fetchEntries = useCallback(async (filters?: { status?: string; class?: string; section?: string }) => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await apaarApi.getEntries(filters);
      
      if (response.success && response.data) {
        setEntries(response.data);
      } else {
        setError(response.error || 'Failed to fetch APAAR entries');
      }
    } catch (err) {
      setError('An error occurred while fetching entries');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const updateEntry = useCallback(async (id: string, updates: Partial<ApaarEntry>) => {
    try {
      const response = await apaarApi.updateEntry(id, updates);
      if (response.success && response.data) {
        setEntries(prev => prev.map(e => e.id === id ? { ...e, ...response.data } : e));
        return { success: true, data: response.data };
      }
      return { success: false, error: response.error };
    } catch (err) {
      return { success: false, error: 'Failed to update entry' };
    }
  }, []);

  const bulkEnterApaar = useCallback(async (entries: { studentId: string; apaarId: string }[]) => {
    try {
      setIsLoading(true);
      const response = await apaarApi.bulkEnterApaar(entries);
      if (response.success) {
        await fetchEntries();
        return { success: true, message: response.message };
      }
      return { success: false, error: response.error };
    } catch (err) {
      return { success: false, error: 'Failed to enter APAAR IDs' };
    } finally {
      setIsLoading(false);
    }
  }, [fetchEntries]);

  const validateEntries = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await apaarApi.validateEntries();
      if (response.success && response.data) {
        setValidationResult(response.data);
        await fetchEntries();
        return { success: true, data: response.data };
      }
      return { success: false, error: response.error };
    } catch (err) {
      return { success: false, error: 'Failed to validate entries' };
    } finally {
      setIsLoading(false);
    }
  }, [fetchEntries]);

  const generateExport = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await apaarApi.generateExport();
      if (response.success && response.data) {
        return { success: true, data: response.data, message: response.message };
      }
      return { success: false, error: response.error };
    } catch (err) {
      return { success: false, error: 'Failed to generate export' };
    } finally {
      setIsLoading(false);
    }
  }, []);

  const stats = {
    total: entries.length,
    pending: entries.filter(e => e.status === 'pending').length,
    entered: entries.filter(e => e.status === 'entered').length,
    validated: entries.filter(e => e.status === 'validated').length,
    submitted: entries.filter(e => e.status === 'submitted').length,
    verified: entries.filter(e => e.status === 'verified').length,
  };

  return {
    entries,
    isLoading,
    error,
    stats,
    validationResult,
    fetchEntries,
    updateEntry,
    bulkEnterApaar,
    validateEntries,
    generateExport,
  };
};
