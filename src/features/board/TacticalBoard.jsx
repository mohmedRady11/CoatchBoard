import { useEffect, useMemo, useRef, useState } from "react";
import { Layer, Line, Rect, Stage, Text, Circle, Arrow, Group } from "react-konva";

const width = 900;
const height = 520;
const boardRatio = width / height;

const createToken = (type) => ({
  id: crypto.randomUUID(),
  type,
  x: 120 + Math.random() * 640,
  y: 80 + Math.random() * 320
});

const createArrow = () => ({
  id: crypto.randomUUID(),
  points: [220, 260, 420, 260],
  stroke: "#fbbf24"
});

const createLine = () => ({
  id: crypto.randomUUID(),
  points: [260, 180, 360, 220],
  stroke: "#38bdf8"
});

export default function TacticalBoard({ onSave, initialBoard }) {
  const boardContainerRef = useRef(null);
  const [boardWidth, setBoardWidth] = useState(0);
  const [tokens, setTokens] = useState(initialBoard?.tokens || []);
  const [arrows, setArrows] = useState(initialBoard?.arrows || []);
  const [movementLines, setMovementLines] = useState(initialBoard?.movementLines || []);
  const [showGrid, setShowGrid] = useState(initialBoard?.showGrid ?? false);
  const [showGoals, setShowGoals] = useState(initialBoard?.showGoals ?? true);
  const [planName, setPlanName] = useState("");
  const [sequence, setSequence] = useState(
    initialBoard?.sequence || [{ action: "Save", transition: "Quick throw", outcome: "Counter attack lane" }]
  );
  const [activeStep, setActiveStep] = useState(0);
  const [drawMode, setDrawMode] = useState("none");
  const [isDrawing, setIsDrawing] = useState(false);
  const [draftArrow, setDraftArrow] = useState(null);
  const [draftLine, setDraftLine] = useState(null);
  const boardHeight = boardWidth > 0 ? boardWidth / boardRatio : 0;

  const boardData = useMemo(
    () => ({ tokens, arrows, movementLines, sequence, showGrid, showGoals }),
    [tokens, arrows, movementLines, sequence, showGrid, showGoals]
  );

  const moveToken = (id, x, y) =>
    setTokens((prev) => prev.map((t) => (t.id === id ? { ...t, x, y } : t)));

  const addStep = () =>
    setSequence((prev) => [...prev, { action: "Pass", transition: "Switch side", outcome: "Build-up" }]);

  const getTokenStyle = (type) => {
    if (type === "player") return { radius: 12, color: "#2563eb", label: "P" };
    if (type === "ball") return { radius: 8, color: "#ffffff", label: "B" };
    return { radius: 10, color: "#f97316", label: "C" };
  };

  const savePlan = () => {
    if (!planName.trim()) return;
    onSave({
      name: planName.trim(),
      boardData,
      createdAt: new Date().toISOString()
    });
    setPlanName("");
  };

  const updateSequence = (field, value) => {
    setSequence((prev) =>
      prev.map((step, index) => (index === activeStep ? { ...step, [field]: value } : step))
    );
  };

  const resetBoard = () => {
    setTokens([]);
    setArrows([]);
    setMovementLines([]);
    setDraftArrow(null);
    setDraftLine(null);
    setIsDrawing(false);
  };

  const getPointerPosition = (stageRef) => {
    const pointer = stageRef?.getPointerPosition();
    if (!pointer) return null;
    return [pointer.x, pointer.y];
  };

  useEffect(() => {
    const element = boardContainerRef.current;
    if (!element) return undefined;

    const resizeBoard = (containerWidth) => {
      const nextWidth = Math.min(width, Math.max(280, containerWidth - 8));
      setBoardWidth(nextWidth);
    };

    resizeBoard(element.clientWidth);
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) resizeBoard(entry.contentRect.width);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const onPointerDown = (event) => {
    if (drawMode === "none") return;
    const pointer = getPointerPosition(event.target.getStage());
    if (!pointer) return;
    setIsDrawing(true);
    if (drawMode === "arrow") {
      setDraftArrow({ id: crypto.randomUUID(), stroke: "#fbbf24", points: [...pointer, ...pointer] });
    }
    if (drawMode === "line") {
      setDraftLine({ id: crypto.randomUUID(), stroke: "#38bdf8", points: [...pointer, ...pointer] });
    }
  };

  const onPointerMove = (event) => {
    if (!isDrawing) return;
    const pointer = getPointerPosition(event.target.getStage());
    if (!pointer) return;
    if (drawMode === "arrow" && draftArrow) {
      setDraftArrow((prev) => (prev ? { ...prev, points: [prev.points[0], prev.points[1], ...pointer] } : prev));
    }
    if (drawMode === "line" && draftLine) {
      setDraftLine((prev) => (prev ? { ...prev, points: [prev.points[0], prev.points[1], ...pointer] } : prev));
    }
  };

  const onPointerUp = () => {
    if (!isDrawing) return;
    setIsDrawing(false);
    if (drawMode === "arrow" && draftArrow) {
      setArrows((prev) => [...prev, draftArrow]);
      setDraftArrow(null);
    }
    if (drawMode === "line" && draftLine) {
      setMovementLines((prev) => [...prev, draftLine]);
      setDraftLine(null);
    }
  };

  return (
    <div className="space-y-4">
      <div className="card grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
        <button className="rounded bg-emerald-600 px-2.5 py-2 text-xs sm:px-3 sm:text-sm" onClick={() => setTokens((p) => [...p, createToken("player")])}>
          Add Player
        </button>
        <button className="rounded bg-blue-600 px-2.5 py-2 text-xs sm:px-3 sm:text-sm" onClick={() => setTokens((p) => [...p, createToken("ball")])}>
          Add Ball
        </button>
        <button className="rounded bg-orange-600 px-2.5 py-2 text-xs sm:px-3 sm:text-sm" onClick={() => setTokens((p) => [...p, createToken("cone")])}>
          Add Cone
        </button>
        <button className="rounded bg-amber-600 px-2.5 py-2 text-xs sm:px-3 sm:text-sm" onClick={() => setArrows((p) => [...p, createArrow()])}>
          Add Arrow
        </button>
        <button className="rounded bg-cyan-600 px-2.5 py-2 text-xs sm:px-3 sm:text-sm" onClick={() => setMovementLines((p) => [...p, createLine()])}>
          Add Line
        </button>
        <button className={`rounded px-2.5 py-2 text-xs sm:px-3 sm:text-sm ${drawMode === "arrow" ? "bg-amber-500" : "bg-slate-700"}`} onClick={() => setDrawMode((prev) => (prev === "arrow" ? "none" : "arrow"))}>
          Draw Arrow
        </button>
        <button className={`rounded px-2.5 py-2 text-xs sm:px-3 sm:text-sm ${drawMode === "line" ? "bg-cyan-500" : "bg-slate-700"}`} onClick={() => setDrawMode((prev) => (prev === "line" ? "none" : "line"))}>
          Draw Line
        </button>
        <button
          className={`rounded px-2.5 py-2 text-xs sm:px-3 sm:text-sm ${showGrid ? "bg-violet-600" : "bg-slate-700"}`}
          onClick={() => setShowGrid((prev) => !prev)}
        >
          {showGrid ? "Hide Grid" : "Show Grid"}
        </button>
        <button
          className={`rounded px-2.5 py-2 text-xs sm:px-3 sm:text-sm ${showGoals ? "bg-pink-600" : "bg-slate-700"}`}
          onClick={() => setShowGoals((prev) => !prev)}
        >
          {showGoals ? "Hide Goals" : "Show Goals"}
        </button>
        <button className="rounded bg-slate-700 px-2.5 py-2 text-xs sm:px-3 sm:text-sm" onClick={resetBoard}>
          Clear
        </button>
      </div>

      <div ref={boardContainerRef} className="w-full rounded-xl border border-slate-800 bg-slate-900/40 p-2 sm:p-3">
        {boardWidth > 0 && (
          <Stage width={boardWidth} height={boardHeight} onMouseDown={onPointerDown} onMouseMove={onPointerMove} onMouseUp={onPointerUp} onTouchStart={onPointerDown} onTouchMove={onPointerMove} onTouchEnd={onPointerUp}>
          <Layer>
            <Rect x={0} y={0} width={boardWidth} height={boardHeight} fill="#166534" />
            {showGrid &&
              Array.from({ length: 11 }).map((_, index) => {
                const x = (index * boardWidth) / 10;
                return <Line key={`grid-v-${index}`} points={[x, 0, x, boardHeight]} stroke="#bbf7d0" opacity={0.12} strokeWidth={1} />;
              })}
            {showGrid &&
              Array.from({ length: 7 }).map((_, index) => {
                const y = (index * boardHeight) / 6;
                return <Line key={`grid-h-${index}`} points={[0, y, boardWidth, y]} stroke="#bbf7d0" opacity={0.12} strokeWidth={1} />;
              })}
            <Rect x={40} y={40} width={boardWidth - 80} height={boardHeight - 80} stroke="#dcfce7" strokeWidth={3} />
            <Line points={[boardWidth / 2, 40, boardWidth / 2, boardHeight - 40]} stroke="#dcfce7" strokeWidth={3} />
            <Circle x={boardWidth / 2} y={boardHeight / 2} radius={64} stroke="#dcfce7" strokeWidth={3} />
            {showGoals && (
              <>
                <Rect x={-4} y={boardHeight / 2 - 45} width={24} height={90} stroke="#ffffff" strokeWidth={3} />
                <Rect x={boardWidth - 20} y={boardHeight / 2 - 45} width={24} height={90} stroke="#ffffff" strokeWidth={3} />
              </>
            )}

            {arrows.map((a) => (
              <Arrow
                key={a.id}
                points={a.points}
                stroke={a.stroke}
                fill={a.stroke}
                pointerLength={10}
                pointerWidth={10}
                strokeWidth={3}
              />
            ))}
            {draftArrow && (
              <Arrow points={draftArrow.points} stroke={draftArrow.stroke} fill={draftArrow.stroke} pointerLength={10} pointerWidth={10} strokeWidth={3} />
            )}
            {movementLines.map((line) => (
              <Line key={line.id} points={line.points} stroke={line.stroke} strokeWidth={3} lineCap="round" lineJoin="round" />
            ))}
            {draftLine && <Line points={draftLine.points} stroke={draftLine.stroke} strokeWidth={3} lineCap="round" lineJoin="round" />}

            {tokens.map((t) => {
              const style = getTokenStyle(t.type);
              return (
                <Group key={t.id}>
                  <Circle
                    x={t.x}
                    y={t.y}
                    radius={style.radius}
                    fill={style.color}
                    draggable
                    onDragEnd={(e) => moveToken(t.id, e.target.x(), e.target.y())}
                  />
                  <Text x={t.x - 4} y={t.y - 6} text={style.label} fill={t.type === "ball" ? "#0f172a" : "#fff"} fontSize={10} />
                </Group>
              );
            })}
          </Layer>
        </Stage>
        )}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="card">
          <h3 className="mb-2 font-semibold">Attack / Play Continuation</h3>
          <div className="mb-2 flex gap-2">
            {sequence.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveStep(idx)}
                className={`rounded px-2 py-1 text-xs ${activeStep === idx ? "bg-emerald-600" : "bg-slate-800"}`}
              >
                Step {idx + 1}
              </button>
            ))}
            <button onClick={addStep} className="rounded bg-slate-700 px-2 py-1 text-xs">
              + Step
            </button>
          </div>
          <div className="space-y-2 text-sm">
            <label className="block">
              <span className="mb-1 block text-xs text-slate-400">Action</span>
              <input
                value={sequence[activeStep]?.action || ""}
                onChange={(e) => updateSequence("action", e.target.value)}
                className="w-full rounded border border-slate-700 bg-slate-950 px-2 py-1"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs text-slate-400">Transition</span>
              <input
                value={sequence[activeStep]?.transition || ""}
                onChange={(e) => updateSequence("transition", e.target.value)}
                className="w-full rounded border border-slate-700 bg-slate-950 px-2 py-1"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs text-slate-400">Outcome</span>
              <input
                value={sequence[activeStep]?.outcome || ""}
                onChange={(e) => updateSequence("outcome", e.target.value)}
                className="w-full rounded border border-slate-700 bg-slate-950 px-2 py-1"
              />
            </label>
          </div>
        </div>
        <div className="card">
          <h3 className="mb-3 font-semibold">Save Tactical Plan</h3>
          <input
            value={planName}
            onChange={(e) => setPlanName(e.target.value)}
            placeholder="Plan name"
            className="mb-2 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm"
          />
          <button onClick={savePlan} className="rounded bg-emerald-600 px-3 py-2 text-sm">
            Save as JSON Plan
          </button>
        </div>
      </div>
    </div>
  );
}
