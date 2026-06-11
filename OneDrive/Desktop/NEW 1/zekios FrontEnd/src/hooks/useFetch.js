// @ts-nocheck
import { useCallback, useEffect, useState } from "react";

export function useFetch(apiFn, deps = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const run = useCallback(async () => {
    setLoading(true); setError(null);
    try {
      const res = await apiFn();
      setData(res);
    } catch (e) {
      setError(e?.response?.data?.message || e?.message || "Failed to fetch");
    } finally { setLoading(false); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useEffect(() => { run(); }, [run]);

  return { data, loading, error, refetch: run };
}
