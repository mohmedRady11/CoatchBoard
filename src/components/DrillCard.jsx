import { Link } from "react-router-dom";

export default function DrillCard({ drill }) {
  return (
    <article className="card">
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-base font-semibold">{drill.title}</h3>
        <span className="rounded bg-slate-800 px-2 py-1 text-xs">{drill.duration} min</span>
      </div>
      <p className="mb-3 text-sm text-slate-300">{drill.description}</p>
      <div className="mb-3 flex flex-wrap gap-2 text-xs">
        <span className="rounded bg-emerald-900/40 px-2 py-1">{drill.category}</span>
        <span className="rounded bg-indigo-900/40 px-2 py-1">{drill.difficulty}</span>
        <span className="rounded bg-amber-900/40 px-2 py-1">{drill.type}</span>
      </div>
      <Link to={`/drills/${drill.id}`} className="text-sm text-emerald-400 hover:text-emerald-300">
        View details
      </Link>
    </article>
  );
}
