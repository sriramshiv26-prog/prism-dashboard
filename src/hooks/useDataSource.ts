import { useState, useEffect } from 'react';
import { DataSource } from '../types';

export const useDataSource = (source: DataSource) => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    // Placeholder implementation
    setLoading(false);
  }, [source]);

  return { data, loading, error };
};
