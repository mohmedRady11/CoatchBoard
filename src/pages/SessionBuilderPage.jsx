import { useMemo, useState } from "react";
import { drills } from "../features/drills/drillsData";
import { sessionStorageService } from "../services/planStorage";

const groups = ["Warm-up", "Main drills", "Finishing drills"];

export default function SessionBuilderPage() {
  const [name, setName] = useState("Friday Match Prep");
  const [timeline, setTimeline] = useState([]);
  const [draggedDrillId, setDraggedDrillId] = useState(null);
  const [draggedTimelineId, setDraggedTimelineId] = useState(null);

  const totalDuration = useMemo(
    () => timeline.reduce((sum, item) => sum + item.duration, 0),
    [timeline]
  );

  const addDrill = (drill, phase) =>
    setTimeline((prev) => [...prev, { ...drill, entryId: crypto.randomUUID(), phase }]);

  const move = (from, to) =>
    setTimeline((prev) => {
      const copy = [...prev];
      const [item] = copy.splice(from, 1);
      copy.splice(to, 0, item);
      return copy;
    });

  const saveSession = () => {
    sessionStorageService.save({ name, drills: timeline, totalDuration, createdAt: new Date().toISOString() });
  };

  const onDropToTimeline = (phase, dropIndex = timeline.length) => {
    if (!draggedDrillId) return;
    const source = drills.find((item) => item.id === draggedDrillId);
    if (!source) return;
    const entry = { ...source, entryId: crypto.randomUUID(), phase };
    setTimeline((prev) => {
      const next = [...prev];
      next.splice(dropIndex, 0, entry);
      return next;
    });
    setDraggedDrillId(null);
  };

  const reorderTimeline = (targetIndex) => {
    if (!draggedTimelineId) return;
    const fromIndex = timeline.findIndex((item) => item.entryId === draggedTimelineId);
    if (fromIndex === -1 || fromIndex === targetIndex) return;
    move(fromIndex, targetIndex);
    setDraggedTimelineId(null);
  };

  return (
    <section className="grid gap-4 lg:grid-cols-2">
      <div className="card">
        <h1 className="mb-3 text-xl font-semibold">Session Builder</h1>
        <div className="space-y-2">
          {drills.map((drill) => (
            <div key={drill.id} className="rounded border border-slate-700 p-3">
              <p className="font-medium">{drill.title}</p>
              <p className="text-xs text-slate-400">{drill.duration} min • {drill.type}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {groups.map((g) => (
                  <button key={g} className="rounded bg-slate-800 px-2 py-1 text-xs" onClick={() => addDrill(drill, g)}>
                    + {g}
                  </button>
                ))}
              </div>
              <p
                className="mt-2 cursor-grab text-xs text-emerald-400"
                draggable
                onDragStart={() => setDraggedDrillId(drill.id)}
              >
                Drag this drill into timeline
              </p>
            </div>
          ))}
        </div>
      </div>

      <div
        className="card"
        onDragOver={(e) => e.preventDefault()}
        onDrop={() => onDropToTimeline("Main drills")}
      >
        <input value={name} onChange={(e) => setName(e.target.value)} className="mb-3 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2" />
        <h2 className="mb-2 font-semibold">Timeline ({totalDuration} min)</h2>
        <p className="mb-3 text-xs text-slate-400">Drag drills from the left panel into this area. Drop cards between timeline entries to reorder.</p>
        <div className="space-y-2">
          {timeline.map((item, idx) => (
            <div
              key={item.entryId}
              className="rounded border border-slate-700 p-3"
              draggable
              onDragStart={() => setDraggedTimelineId(item.entryId)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => reorderTimeline(idx)}
            >
              <p className="text-sm font-medium">{item.phase}: {item.title}</p>
              <p className="text-xs text-slate-400">{item.duration} min</p>
              <div className="mt-2 flex gap-2">
                <button disabled={idx === 0} className="rounded bg-slate-800 px-2 py-1 text-xs disabled:opacity-50" onClick={() => move(idx, idx - 1)}>
                  Up
                </button>
                <button disabled={idx === timeline.length - 1} className="rounded bg-slate-800 px-2 py-1 text-xs disabled:opacity-50" onClick={() => move(idx, idx + 1)}>
                  Down
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-2 flex flex-wrap gap-2">
          {groups.map((phase) => (
            <button
              key={phase}
              className="rounded bg-slate-800 px-2 py-1 text-xs"
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => onDropToTimeline(phase)}
            >
              Drop for {phase}
            </button>
          ))}
        </div>
        <button onClick={saveSession} className="mt-3 rounded bg-emerald-600 px-3 py-2 text-sm font-medium">
          Save Session
        </button>
      </div>
    </section>
  );
}
