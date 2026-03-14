import { useMemo, useRef, useState } from 'react';
import { algorithms } from '../data/algorithms';
import { generateArray, runBubbleSort, runInsertionSort } from '../lib/visualizer';
import { ArrayPattern, VisualMetrics } from '../types/algorithm';

const patterns: ArrayPattern[] = ['random', 'nearly-sorted', 'reversed', 'few-unique'];

export function VisualizerPage(): JSX.Element {
  const visualizable = useMemo(() => algorithms.filter((a) => a.visualizationSupported), []);
  const [algorithmId, setAlgorithmId] = useState('bubble');
  const [size, setSize] = useState(30);
  const [pattern, setPattern] = useState<ArrayPattern>('random');
  const [speedMs, setSpeedMs] = useState(20);
  const [values, setValues] = useState<number[]>(() => generateArray(30, 'random'));
  const [metrics, setMetrics] = useState<VisualMetrics>({ comparisons: 0, swaps: 0, writes: 0, elapsedMs: 0 });
  const [activeIndices, setActiveIndices] = useState<number[]>([]);
  const [running, setRunning] = useState(false);
  const stopRef = useRef(false);

  const regenerate = (): void => {
    setValues(generateArray(size, pattern));
    setMetrics({ comparisons: 0, swaps: 0, writes: 0, elapsedMs: 0 });
    setActiveIndices([]);
  };

  const start = async (): Promise<void> => {
    setRunning(true);
    stopRef.current = false;
    const controls = {
      speedMs,
      shouldStop: () => stopRef.current,
      onStep: async (step: { values: number[]; metrics: VisualMetrics; activeIndices: number[] }) => {
        setValues(step.values);
        setMetrics(step.metrics);
        setActiveIndices(step.activeIndices);
      }
    };

    if (algorithmId === 'insertion' || algorithmId === 'binary-insertion') {
      await runInsertionSort(values, controls);
    } else {
      await runBubbleSort(values, controls);
    }

    setRunning(false);
    setActiveIndices([]);
  };

  const selected = algorithms.find((a) => a.id === algorithmId);

  return (
    <div className="space-y-5 pb-16 md:pb-0">
      <h1 className="text-3xl font-bold">Visualizer</h1>
      <p className="text-slate-300">Animation is available for a curated subset. Expensive or novelty sorts are documented as educational-only.</p>
      <section className="card grid gap-3 p-4 md:grid-cols-6">
        <select value={algorithmId} onChange={(e) => setAlgorithmId(e.target.value)} className="rounded bg-slate-800 p-2 text-sm">
          {visualizable.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
        </select>
        <select value={pattern} onChange={(e) => setPattern(e.target.value as ArrayPattern)} className="rounded bg-slate-800 p-2 text-sm">
          {patterns.map((p) => <option key={p} value={p}>{p}</option>)}
        </select>
        <label className="text-xs">Size {size}<input type="range" min={8} max={80} value={size} onChange={(e) => setSize(Number(e.target.value))} className="w-full" /></label>
        <label className="text-xs">Speed {speedMs}ms<input type="range" min={5} max={100} value={speedMs} onChange={(e) => setSpeedMs(Number(e.target.value))} className="w-full" /></label>
        <button className="rounded bg-slate-700 px-3 py-2 text-sm" onClick={regenerate} disabled={running}>Reset</button>
        <button className="rounded bg-amber-600 px-3 py-2 text-sm" onClick={() => { stopRef.current = true; setRunning(false); }} disabled={!running}>Pause</button>
        <button className="rounded bg-indigo-600 px-3 py-2 text-sm" onClick={() => { void start(); }} disabled={running}>Start</button>
      </section>

      <section className="card p-4">
        <div className="mb-2 grid grid-cols-2 gap-2 text-xs sm:grid-cols-4">
          <p>Comparisons: {metrics.comparisons}</p><p>Swaps: {metrics.swaps}</p><p>Writes: {metrics.writes}</p><p>Elapsed: {metrics.elapsedMs.toFixed(1)}ms</p>
        </div>
        <div className="flex h-64 items-end gap-1 overflow-hidden rounded bg-slate-950 p-2">
          {values.map((value, idx) => (
            <div
              key={`${idx}-${value}`}
              className={`flex-1 rounded-t ${activeIndices.includes(idx) ? 'bg-cyan-400' : 'bg-indigo-500'}`}
              style={{ height: `${Math.max(4, value)}%` }}
              aria-label={`bar-${idx}`}
            />
          ))}
        </div>
      </section>

      {selected && !selected.visualizationSupported ? (
        <p className="text-sm text-amber-300">{selected.name} is educational-only to avoid browser freezing for costly behavior.</p>
      ) : null}
    </div>
  );
}
