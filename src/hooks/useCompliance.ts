import { useState, useEffect, useCallback } from 'react';
import type { ComplianceReport } from '@/types';
import { complianceApi } from '@/api/demoApi';

export const useCompliance = () => {
  const [reports, setReports] = useState<ComplianceReport[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchReports = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await complianceApi.getReports();
      
      if (response.success && response.data) {
        setReports(response.data);
      } else {
        setError(response.error || 'Failed to fetch reports');
      }
    } catch (err) {
      setError('An error occurred while fetching reports');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const generateReport = useCallback(async (type: string, format: string) => {
    try {
      setIsLoading(true);
      const response = await complianceApi.generateReport(type, format);
      if (response.success && response.data) {
        setReports(prev => [...prev, response.data!]);
        return { success: true, data: response.data, message: response.message };
      }
      return { success: false, error: response.error };
    } catch (err) {
      return { success: false, error: 'Failed to generate report' };
    } finally {
      setIsLoading(false);
    }
  }, []);

  const submitReport = useCallback(async (id: string, governmentRef: string) => {
    try {
      const response = await complianceApi.submitReport(id, governmentRef);
      if (response.success && response.data) {
        setReports(prev => prev.map(r => r.id === id ? response.data! : r));
        return { success: true, data: response.data, message: response.message };
      }
      return { success: false, error: response.error };
    } catch (err) {
      return { success: false, error: 'Failed to submit report' };
    }
  }, []);

  const downloadReport = useCallback(async (id: string) => {
    try {
      const response = await complianceApi.downloadReport(id);
      if (response.success && response.data) {
        return { success: true, data: response.data };
      }
      return { success: false, error: response.error };
    } catch (err) {
      return { success: false, error: 'Failed to download report' };
    }
  }, []);

  useEffect(() => {
    fetchReports();
  }, [fetchReports]);

  const stats = {
    total: reports.length,
    pending: reports.filter(r => r.status === 'pending').length,
    generating: reports.filter(r => r.status === 'generating').length,
    ready: reports.filter(r => r.status === 'ready').length,
    submitted: reports.filter(r => r.status === 'submitted').length,
  };

  return {
    reports,
    isLoading,
    error,
    stats,
    fetchReports,
    generateReport,
    submitReport,
    downloadReport,
  };
};
