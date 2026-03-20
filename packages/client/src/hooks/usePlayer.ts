/**
 * usePlayer Hook
 *
 * Fetches the current player's data (GET /player) and provides:
 *   - player: Player object with attributes, stamina, fatigue, form
 *   - loading: boolean
 *   - error: string | null
 *   - refetch: () => void — call after any action that changes player state
 *
 * This is the most-used hook in the app. The dashboard, training,
 * and match screens all need current player state.
 *
 * Stamina is recomputed server-side on every GET /player call,
 * so refetching always gives fresh stamina values.
 *
 * TODO: Consider SWR or React Query for caching/revalidation.
 * For V0, a simple useState + useEffect is sufficient.
 */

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
