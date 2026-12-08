"use client";

import { useCallback, useEffect, useState } from "react";

export function useClientResource<T>(
  fetcher: () => Promise<T>,
  deps: unknown[] = []
) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetcher();
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load data");
    } finally {
      setLoading(false);
    }
  }, deps);

  /** Background refresh (e.g. chat polling) — updates data without a loading flash. */
  const refreshSilently = useCallback(async () => {
    try {
      const result = await fetcher();
      setData(result);
    } catch {
      /* keep the current data on transient failures */
    }
  }, deps);

  useEffect(() => {
    refetch();
  }, [refetch]);

  return { data, loading, error, refetch, refreshSilently };
}
