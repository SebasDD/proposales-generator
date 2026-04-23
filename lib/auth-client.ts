// lib/auth-client.ts
import { useEffect, useState } from 'react';

export function useAuth() {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSession = async () => {
      try {
        const response = await fetch('/api/auth/session');
        const data = await response.json();
        setSession(data);
      } catch (error) {
        console.error('Error fetching session:', error);
      } finally {
        setLoading(false);
      }
    };

    // Solo en cliente
    if (typeof window !== 'undefined') {
      fetchSession();
    }
  }, []);

  return { session, loading };
}