import { useState, useEffect, useCallback } from 'react';
import type { DashboardStats, Activity } from '@/types';
import { dashboardApi } from '@/api/demoApi';

export const useDashboard = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchStats = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await dashboardApi.getStats();
      if (response.success && response.data) {
        setStats(response.data);
      } else {
        setError(response.error || 'Failed to fetch stats');
      }
    } catch (err) {
      setError('An error occurred while fetching stats');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const fetchActivities = useCallback(async (limit?: number) => {
    try {
      const response = await dashboardApi.getActivities(limit);
      if (response.success && response.data) {
        setActivities(response.data);
      }
    } catch (err) {
      console.error('Failed to fetch activities:', err);
    }
  }, []);

  const refresh = useCallback(async () => {
    await Promise.all([fetchStats(), fetchActivities()]);
  }, [fetchStats, fetchActivities]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return {
    stats,
    activities,
    isLoading,
    error,
    refresh,
    fetchStats,
    fetchActivities,
  };
};
