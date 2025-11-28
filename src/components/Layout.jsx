import React from "react";
import { Link, NavLink } from "react-router-dom";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-slate-100">
      <header className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="text-xl font-semibold text-slate-900">
            Smart Citizen Portal
          </Link>
          <nav className="flex gap-4 text-sm">
            <NavLink
              to="/citizen/requests"
              className={({ isActive }) =>
                "px-2 py-1 rounded " +
                (isActive ? "bg-slate-900 text-white" : "text-slate-700 hover:bg-slate-100")
              }
            >
              My Requests
            </NavLink>
            <NavLink
              to="/citizen/new"
              className={({ isActive }) =>
                "px-2 py-1 rounded " +
                (isActive ? "bg-slate-900 text-white" : "text-slate-700 hover:bg-slate-100")
              }
            >
              New Request
            </NavLink>
            <NavLink
              to="/staff/dashboard"
              className={({ isActive }) =>
                "px-2 py-1 rounded " +
                (isActive ? "bg-slate-900 text-white" : "text-slate-700 hover:bg-slate-100")
              }
            >
              Staff Dashboard
            </NavLink>
          </nav>
        </div>
      </header>
      <main className="flex-1">
        <div className="max-w-6xl mx-auto px-4 py-8">{children}</div>
      </main>
    </div>
  );
}
