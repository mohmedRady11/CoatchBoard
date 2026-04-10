import { Link, Navigate, useParams } from "react-router-dom";
import { drills } from "../features/drills/drillsData";

export default function DrillDetailsPage() {
  const { drillId } = useParams();
  const drill = drills.find((d) => d.id === drillId);
  if (!drill) return <Navigate to="/" replace />;

  return (
    <section className="space-y-4">
      <div className="card">
        <h1 className="mb-1 text-2xl font-semibold">{drill.title}</h1>
        <p className="mb-4 text-slate-300">{drill.description}</p>
        <div className="grid gap-2 text-sm md:grid-cols-2">
          <p><strong>Duration:</strong> {drill.duration} minutes</p>
          <p><strong>Difficulty:</strong> {drill.difficulty}</p>
          <p><strong>Type:</strong> {drill.type}</p>
          <p><strong>Player Focus:</strong> {drill.playerFocus}</p>
          <p><strong>Players:</strong> {drill.players}</p>
          <p><strong>Equipment:</strong> {drill.equipment.join(", ")}</p>
        </div>
      </div>

      <div className="card">
        <h2 className="mb-3 text-lg font-semibold">Drill Video</h2>
        <div className="aspect-video overflow-hidden rounded-md border border-slate-800">
          <iframe src={drill.videoUrl} title={drill.title} className="h-full w-full" allowFullScreen />
        </div>
      </div>

      <Link
        to="/board"
        state={{
          initialBoard: {
            sequence: [
              {
                action: `Start: ${drill.title}`,
                transition: "Progress through key zone",
                outcome: "Finish phase with controlled execution"
              }
            ]
          }
        }}
        className="inline-flex rounded bg-emerald-600 px-4 py-2 text-sm font-medium"
      >
        Open in Tactical Board
      </Link>
    </section>
  );
}
