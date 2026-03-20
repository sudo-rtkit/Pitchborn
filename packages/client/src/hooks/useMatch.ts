/**
 * useMatch Hook
 *
 * Fetches the current match state (GET /match/current) and provides:
 *   - match: Match object or null (no match scheduled)
 *   - status: "pending" | "completed" | "none"
 *   - loading / error
 *   - refetch: call after setting tactics
 *
 * The match screen uses this to decide which view to render:
 *   - pending → pre-match tactics picker
 *   - completed → score + report viewer
 *   - none → "first match coming soon" message
 *
 * Also exposes setTactics() and getReport() actions that
 * auto-refetch after mutation.
 */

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

  const status: MatchStatus = !data
    ? "none"
    : data.playedAt
      ? "completed"
      : "pending";

  const setTactics = async (stance: Stance) => {
    // TODO: POST /match/set-tactics, then refetch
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
