import { useMemo, useState } from "react";
import DrillCard from "../components/DrillCard";
import { categories, drills } from "../features/drills/drillsData";

export default function HomePage() {
  const [filters, setFilters] = useState({
    q: "",
    category: "All",
    difficulty: "All",
    type: "All",
    maxDuration: 120
  });

  const filtered = useMemo(
    () =>
      drills.filter((d) => {
        const query = filters.q.toLowerCase();
        const byQuery =
          d.title.toLowerCase().includes(query) ||
          d.description.toLowerCase().includes(query) ||
          d.tags.some((t) => t.toLowerCase().includes(query));
        const byCategory = filters.category === "All" || d.category === filters.category;
        const byDifficulty = filters.difficulty === "All" || d.difficulty === filters.difficulty;
        const byType = filters.type === "All" || d.type === filters.type;
        const byDuration = d.duration <= filters.maxDuration;
        return byQuery && byCategory && byDifficulty && byType && byDuration;
      }),
    [filters]
  );

  return (
    <section className="space-y-4">
      <div className="card">
        <h1 className="mb-1 text-xl font-semibold">Training Library</h1>
        <p className="mb-4 text-sm text-slate-400">Goalkeeper + full team drills with fast filtering and tags.</p>
        <div className="grid gap-2 md:grid-cols-5">
          <input
            placeholder="Search drills or tags"
            className="rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm"
            value={filters.q}
            onChange={(e) => setFilters((p) => ({ ...p, q: e.target.value }))}
          />
          <select className="rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm" value={filters.category} onChange={(e) => setFilters((p) => ({ ...p, category: e.target.value }))}>
            <option>All</option>
            {categories.map((c) => <option key={c}>{c}</option>)}
          </select>
          <select className="rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm" value={filters.difficulty} onChange={(e) => setFilters((p) => ({ ...p, difficulty: e.target.value }))}>
            <option>All</option>
            <option>Beginner</option>
            <option>Intermediate</option>
            <option>Advanced</option>
          </select>
          <select className="rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm" value={filters.type} onChange={(e) => setFilters((p) => ({ ...p, type: e.target.value }))}>
            <option>All</option>
            <option>Goalkeeper</option>
            <option>Defending</option>
            <option>Attacking</option>
            <option>Team play</option>
          </select>
          <input
            type="number"
            min={5}
            max={120}
            className="rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm"
            value={filters.maxDuration}
            onChange={(e) => setFilters((p) => ({ ...p, maxDuration: Number(e.target.value) || 120 }))}
          />
        </div>
      </div>
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((drill) => <DrillCard key={drill.id} drill={drill} />)}
      </div>
    </section>
  );
}
