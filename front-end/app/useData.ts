import { useEffect, useState } from 'react';

export const doEet = async <T, B>(url: string, method?: 'GET' | 'POST' | 'PUT' | 'DELETE', body?: B) => {
  const headers = new Headers([
    ["Access-Control-Allow-Origin", "*"],
  ]);

  const response = await fetch(url, {
    method: !method ? 'GET' : method,
    headers,
    body: JSON.stringify(body),
  });
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  return await response.json() as T;
}

export const useData = <T, B>({url, method, body}: { url: string, method?: 'GET' | 'POST' | 'PUT' | 'DELETE', body?: B }, ) => {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Define an asynchronous function inside the effect
    const fetchData = async () => {
      try {
        const r = await doEet(url, method, body);
        setData(r as T);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData()
  }, []);

  return ({data, isLoading, error})
}