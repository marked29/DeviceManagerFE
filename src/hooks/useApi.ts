import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';

export function useApi<T>(apiCall: () => Promise<T>, dependencies: any[] = []) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const execute = async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await apiCall();
      setData(result);
    } catch (err: any) {
      const message = err.response?.data?.message || err.message || 'An error occurred';
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    execute();
  }, dependencies);

  return { data, loading, error, refetch: execute };
}

export function usePolling<T>(apiCall: () => Promise<T>, interval: number = 15000, dependencies: any[] = []) {
  const { data, loading, error, refetch } = useApi(apiCall, dependencies);

  useEffect(() => {
    const intervalId = setInterval(refetch, interval);
    return () => clearInterval(intervalId);
  }, [refetch, interval]);

  return { data, loading, error, refetch };
}

export function useAsyncOperation() {
  const [loading, setLoading] = useState(false);

  const execute = async <T>(operation: () => Promise<T>): Promise<T | null> => {
    try {
      setLoading(true);
      const result = await operation();
      return result;
    } catch (err: any) {
      const message = err.response?.data?.message || err.message || 'Operation failed';
      toast.error(message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { loading, execute };
}
