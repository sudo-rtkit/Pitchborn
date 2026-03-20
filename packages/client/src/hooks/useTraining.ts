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
      await fetchAvailability();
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
