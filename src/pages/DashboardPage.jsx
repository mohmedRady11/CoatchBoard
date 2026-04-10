import { Link } from "react-router-dom";
import { planStorage, sessionStorageService } from "../services/planStorage";

export default function DashboardPage() {
  const plans = planStorage.getAll();
  const sessions = sessionStorageService.getAll();

  return (
    <section className="space-y-4">
      <div className="card">
        <h1 className="text-xl font-semibold">Dashboard</h1>
        <p className="text-sm text-slate-400">Saved tactical plans and sessions (localStorage-backed).</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="card">
          <h2 className="mb-3 font-semibold">Saved Tactical Plans</h2>
          <div className="space-y-2">
            {plans.length === 0 && <p className="text-sm text-slate-400">No saved plans yet.</p>}
            {plans.map((plan) => (
              <div key={plan.id} className="rounded border border-slate-700 p-3">
                <p className="font-medium">{plan.name}</p>
                <p className="text-xs text-slate-400">{new Date(plan.createdAt).toLocaleString()}</p>
                <Link to="/board" state={{ initialBoard: plan.boardData }} className="mt-2 inline-block text-sm text-emerald-400">
                  Reopen in board
                </Link>
              </div>
            ))}
          </div>
        </div>
        <div className="card">
          <h2 className="mb-3 font-semibold">Saved Sessions</h2>
          <div className="space-y-2">
            {sessions.length === 0 && <p className="text-sm text-slate-400">No sessions yet.</p>}
            {sessions.map((session) => (
              <div key={session.id} className="rounded border border-slate-700 p-3">
                <p className="font-medium">{session.name}</p>
                <p className="text-xs text-slate-400">Total duration: {session.totalDuration} min</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
