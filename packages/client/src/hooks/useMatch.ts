import { useState, useEffect, useCallback } from "react";
import type { Match, MatchReport, Stance } from "@pitchborn/shared";
import { match as matchApi } from "../lib/api";

type MatchStatus = "pending" | "completed" | "none";

export function useMatch() {
  const [data, setData] = useState<Match | null>(null);
  const [report, setReport] = useState<MatchReport | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCurrent = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await matchApi.getCurrent();
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load match");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchCurrent(); }, [fetchCurrent]);

  const status: MatchStatus = !data ? "none" : data.playedAt ? "completed" : "pending";

  const setTactics = async (stance: Stance) => {
    await matchApi.setTactics({ stance });
    await fetchCurrent();
  };

  const fetchReport = async (matchId: string) => {
    try {
      const r = await matchApi.getReport(matchId);
      setReport(r);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load report");
    }
  };

  return { match: data, status, report, loading, error, setTactics, fetchReport, refetch: fetchCurrent };
}
