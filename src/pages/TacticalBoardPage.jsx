import TacticalBoard from "../features/board/TacticalBoard";
import { planStorage } from "../services/planStorage";
import { useLocation } from "react-router-dom";

export default function TacticalBoardPage() {
  const location = useLocation();
  const initialBoard = location.state?.initialBoard;

  return (
    <section className="space-y-3">
      <h1 className="text-xl font-semibold">Tactical Board</h1>
      <TacticalBoard initialBoard={initialBoard} onSave={(plan) => planStorage.save(plan)} />
    </section>
  );
}
