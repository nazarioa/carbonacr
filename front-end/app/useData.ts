import { useEffect, useState } from 'react';


export const useData = <T>({url, method}: {url: string, method: 'GET' | 'POST' | 'PUT'}) => {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Define an asynchronous function inside the effect
     const fetchData = async () => {
       const headers = new Headers([
         ["Access-Control-Allow-Origin", "*"],
       ]);

      try {
        const response = await fetch(url, {
          method,
          headers,
        }); // Replace with your API endpoint
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result = await response.json() as T;
        console.log(' >>> NAZ: result', result);
        setData(result);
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