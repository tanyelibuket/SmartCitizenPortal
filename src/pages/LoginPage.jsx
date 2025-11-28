import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Input } from "../components/ui/Input.jsx";
import { Button } from "../components/ui/Button.jsx";

export default function LoginPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", password: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | loading | error

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function validate() {
    const next = {};
    if (!form.username) next.username = "Username is required.";
    if (!form.password) next.password = "Password is required.";
    if (form.username && !form.username.includes("@")) {
      next.username = "Please enter a valid email-style username.";
    }
    return next;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const v = validate();
    setErrors(v);
    if (Object.keys(v).length > 0) return;
    setStatus("loading");

    setTimeout(() => {
      // simple mock login: if username contains "staff" go to staff dashboard
      if (form.username.toLowerCase().includes("staff")) {
        setStatus("idle");
        navigate("/staff/dashboard");
      } else {
        setStatus("idle");
        navigate("/citizen/requests");
      }
    }, 800);
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <div className="w-full max-w-md rounded-2xl bg-white shadow-sm border border-slate-200 px-8 py-10">
        <h1 className="text-2xl font-semibold text-center mb-6">Smart Citizen Portal</h1>
        <h2 className="text-lg font-semibold text-center mb-6">Sign In</h2>
        <form onSubmit={handleSubmit}>
          <Input
            label="Username"
            name="username"
            type="text"
            placeholder="username@example.com"
            value={form.username}
            onChange={handleChange}
            error={errors.username}
          />
          <Input
            label="Password"
            name="password"
            type="password"
            placeholder="••••••••"
            value={form.password}
            onChange={handleChange}
            error={errors.password}
          />
          {status === "error" && (
            <p className="text-sm text-red-600 mb-3">
              There was a problem signing you in. Please try again.
            </p>
          )}
          <div className="flex justify-between items-center mb-4">
            <button
              type="button"
              className="text-xs text-blue-600 hover:underline"
              onClick={() => alert("Password reset flow not implemented in this prototype.")}
            >
              Forgot password?
            </button>
          </div>
          <Button
            type="submit"
            className="w-full"
            disabled={status === "loading"}
          >
            {status === "loading" ? "Signing in..." : "Log In"}
          </Button>
          <p className="mt-4 text-[11px] text-slate-500 text-center">
            By logging in you agree to data processing and municipal privacy policy.
          </p>
        </form>
      </div>
    </div>
  );
}
