import { useState, useEffect } from 'react';

export default function useJsonFetch(url, opts) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const abortController = new AbortController();
    const signal = abortController.signal;
    
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const response = await fetch(url, { ...opts, signal });
        
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        
        try {
          const json = await response.json();
          if (!signal.aborted) {
            setData(json);
          }
        } catch (e) {
          throw new Error('Error parsing JSON response');
        }
        
      } catch (e) {
        if (!signal.aborted) {
          setError(e.message);
        }
      } finally {
        if (!signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchData();
    
    return () => {
      abortController.abort();
    };
  }, [url]);

  return [data, loading, error];
}