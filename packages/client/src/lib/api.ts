/**
 * API Client — Typed HTTP Layer
 *
 * Thin wrapper around fetch for all V0 server endpoints.
 * Every function maps 1:1 to a server route. Types are imported
 * from @pitchborn/shared to ensure client and server stay in sync.
 *
 * All requests go through the Vite dev proxy (/api → localhost:3001)
 * in development. In production, configure the base URL via env.
 *
 * Error handling: each function throws on non-2xx responses with
 * the server's error message. Components handle errors via hooks.
 *
 * V0 endpoints (13 total):
 *   Auth:     register, login, logout
 *   Player:   getPlayer, createPlayer
 *   Training: getAvailable, train, rest
 *   Match:    getCurrent, setTactics, getReport
 */

import type {
  RegisterRequest,
  LoginRequest,
  CreatePlayerRequest,
  TrainRequest,
  SetTacticsRequest,
  Player,
  TrainingAvailability,
  DrillResult,
  Match,
  MatchReport,
} from "@pitchborn/shared";

const BASE = "/api";

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Request failed: ${res.status}`);
  }
  return res.json();
}

// ─── Auth ────────────────────────────────────────────────────────────

export const auth = {
  register: (data: RegisterRequest) =>
    request("/auth/register", { method: "POST", body: JSON.stringify(data) }),

  login: (data: LoginRequest) =>
    request("/auth/login", { method: "POST", body: JSON.stringify(data) }),

  logout: () =>
    request("/auth/logout", { method: "POST" }),
};

// ─── Player ──────────────────────────────────────────────────────────

export const player = {
  get: () =>
    request<Player>("/player"),

  create: (data: CreatePlayerRequest) =>
    request<Player>("/player", { method: "POST", body: JSON.stringify(data) }),
};

// ─── Training ────────────────────────────────────────────────────────

export const training = {
  getAvailable: () =>
    request<TrainingAvailability>("/training/available"),

  train: (data: TrainRequest) =>
    request<DrillResult>("/training/train", { method: "POST", body: JSON.stringify(data) }),

  rest: () =>
    request("/training/rest", { method: "POST" }),
};

// ─── Match ───────────────────────────────────────────────────────────

export const match = {
  getCurrent: () =>
    request<Match | null>("/match/current"),

  setTactics: (data: SetTacticsRequest) =>
    request<Match>("/match/set-tactics", { method: "POST", body: JSON.stringify(data) }),

  getReport: (matchId: string) =>
    request<MatchReport>(`/match/${matchId}/report`),
};
