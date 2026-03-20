import type {
  RegisterRequest, LoginRequest, CreatePlayerRequest,
  TrainRequest, SetTacticsRequest,
  Player, TrainingAvailability, DrillResult, Match, MatchReport,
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

export const auth = {
  register: (data: RegisterRequest) =>
    request("/auth/register", { method: "POST", body: JSON.stringify(data) }),
  login: (data: LoginRequest) =>
    request("/auth/login", { method: "POST", body: JSON.stringify(data) }),
  logout: () =>
    request("/auth/logout", { method: "POST" }),
};

export const player = {
  get: () => request<Player>("/player"),
  create: (data: CreatePlayerRequest) =>
    request<Player>("/player", { method: "POST", body: JSON.stringify(data) }),
};

export const training = {
  getAvailable: () => request<TrainingAvailability>("/training/available"),
  train: (data: TrainRequest) =>
    request<DrillResult>("/training/train", { method: "POST", body: JSON.stringify(data) }),
  rest: () => request("/training/rest", { method: "POST" }),
};

export const match = {
  getCurrent: () => request<Match | null>("/match/current"),
  setTactics: (data: SetTacticsRequest) =>
    request<Match>("/match/set-tactics", { method: "POST", body: JSON.stringify(data) }),
  getReport: (matchId: string) => request<MatchReport>(`/match/${matchId}/report`),
};
