import React from "react";
import { NavLink } from "react-router-dom";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="app-shell">
      <main className="app-content">{children}</main>
      <nav className="app-nav">
        <NavLink to="/" className="nav-tab" end><span>Dashboard</span></NavLink>
        <NavLink to="/training" className="nav-tab"><span>Training</span></NavLink>
        <NavLink to="/match" className="nav-tab"><span>Match</span></NavLink>
      </nav>
    </div>
  );
}
