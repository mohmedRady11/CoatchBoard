import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  if (isAuthenticated) return <Navigate to="/" replace />;

  const onSubmit = (e) => {
    e.preventDefault();
    const ok = login(form.email, form.password);
    if (!ok) {
      setError("Please provide valid credentials.");
      return;
    }
    navigate("/", { replace: true });
  };

  return (
    <div className="grid min-h-screen place-items-center bg-slate-950 p-4">
      <form onSubmit={onSubmit} className="w-full max-w-md rounded-xl border border-slate-800 bg-slate-900 p-6">
        <h1 className="mb-1 text-2xl font-semibold">Coach Login</h1>
        <p className="mb-6 text-sm text-slate-400">Authentication is memory-only. Refresh logs out.</p>
        <label className="mb-3 block">
          <span className="mb-1 block text-sm">Email</span>
          <input
            type="email"
            className="w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2"
            value={form.email}
            onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
          />
        </label>
        <label className="mb-4 block">
          <span className="mb-1 block text-sm">Password</span>
          <input
            type="password"
            className="w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2"
            value={form.password}
            onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
          />
        </label>
        {error && <p className="mb-3 text-sm text-red-400">{error}</p>}
        <button className="w-full rounded-md bg-emerald-600 px-3 py-2 font-medium hover:bg-emerald-500">Login</button>
      </form>
    </div>
  );
}
