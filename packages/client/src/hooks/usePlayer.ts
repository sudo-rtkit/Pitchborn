import { useState, useEffect, useCallback } from "react";
import type { Player } from "@pitchborn/shared";
import { player as playerApi } from "../lib/api";

export function usePlayer() {
  const [data, setData] = useState<Player | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetch = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await playerApi.get();
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load player");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetch(); }, [fetch]);

  return { player: data, loading, error, refetch: fetch };
}
