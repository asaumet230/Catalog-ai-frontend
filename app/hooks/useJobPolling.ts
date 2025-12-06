import { useState, useEffect, useCallback, useRef } from 'react';
import { catalogApiService, type JobStatus } from '@/app/services';

const POLLING_INTERVAL = 3000; // 3 seconds

export function useJobPolling(jobId: string | null) {
  const [jobStatus, setJobStatus] = useState<JobStatus | null>(null);
  const [isPolling, setIsPolling] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const checkJobStatus = useCallback(async () => {
    if (!jobId) return;

    try {
      const status = await catalogApiService.getJobStatus(jobId);
      setJobStatus(status);
      setError(null);

      // Stop polling if job is completed or failed
      if (status.job.status === 'completed' || status.job.status === 'failed') {
        setIsPolling(false);
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
        }
      }
    } catch (err) {
      console.error('Error checking job status:', err);
      setError(err instanceof Error ? err.message : 'Failed to check job status');
      setIsPolling(false);
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }
  }, [jobId]);

  const startPolling = useCallback(() => {
    if (!jobId || isPolling) return;

    setIsPolling(true);
    checkJobStatus(); // Check immediately

    // Then poll every POLLING_INTERVAL
    intervalRef.current = setInterval(() => {
      checkJobStatus();
    }, POLLING_INTERVAL);
  }, [jobId, isPolling, checkJobStatus]);

  const stopPolling = useCallback(() => {
    setIsPolling(false);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  return {
    jobStatus,
    isPolling,
    error,
    startPolling,
    stopPolling,
    checkJobStatus,
  };
}
