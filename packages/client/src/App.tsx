import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { AppShell } from "./components/layout/AppShell";
import { AuthScreen } from "./components/screens/AuthScreen";
import { CreatePlayerScreen } from "./components/screens/CreatePlayerScreen";
import { DashboardScreen } from "./components/screens/DashboardScreen";
import { TrainingScreen } from "./components/screens/TrainingScreen";
import { MatchScreen } from "./components/screens/MatchScreen";

export function App() {
  // TODO: Replace with real auth state from context/hook
  const isAuthenticated = false;
  const hasPlayer = false;

  if (!isAuthenticated) {
    return (
      <Routes>
        <Route path="/login" element={<AuthScreen />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    );
  }

  if (!hasPlayer) {
    return (
      <Routes>
        <Route path="/create" element={<CreatePlayerScreen />} />
        <Route path="*" element={<Navigate to="/create" replace />} />
      </Routes>
    );
  }

  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<DashboardScreen />} />
        <Route path="/training" element={<TrainingScreen />} />
        <Route path="/match" element={<MatchScreen />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppShell>
  );
}
