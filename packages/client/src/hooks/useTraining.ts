/**
 * useTraining Hook
 *
 * Fetches training availability (GET /training/available) and provides
 * actions for drill execution and rest days.
 *
 * State:
 *   - availability: drills, slotsUsed, slotsMax, stamina, fatigue
 *   - lastResult: DrillResult from most recent drill execution (or null)
 *   - loading / error
 *
 * Actions:
 *   - executeDrill(drillType) → POST /training/train → updates lastResult
 *   - takeRestDay() → POST /training/rest → refetches availability
 *
 * The training screen renders drill cards from availability.drills
 * and disables them based on slots remaining and stamina.
 */

import { useState, useEffect, useCallback } from "react";
import type { TrainingAvailability, DrillResult, DrillType } from "@pitchborn/shared";
import { training as trainingApi } from "../lib/api";

export function useTraining() {
  const [availability, setAvailability] = useState<TrainingAvailability | null>(null);
  const [lastResult, setLastResult] = useState<DrillResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAvailability = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await trainingApi.getAvailable();
      setAvailability(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load training");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchAvailability(); }, [fetchAvailability]);

  const executeDrill = async (drillType: DrillType) => {
    try {
      setError(null);
      const result = await trainingApi.train({ drillType });
      setLastResult(result);
      await fetchAvailability(); // Refetch to update slots/stamina
      return result;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Drill failed");
      return null;
    }
  };

  const takeRestDay = async () => {
    try {
      setError(null);
      await trainingApi.rest();
      setLastResult(null);
      await fetchAvailability();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Rest failed");
    }
  };

  return { availability, lastResult, loading, error, executeDrill, takeRestDay, refetch: fetchAvailability };
}
