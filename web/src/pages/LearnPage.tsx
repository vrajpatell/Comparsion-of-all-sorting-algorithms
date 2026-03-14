import { useMemo, useState } from 'react';
import { algorithms } from '../data/algorithms';

export function LearnPage(): JSX.Element {
  const [selectedId, setSelectedId] = useState(algorithms[0].id);
  const selected = useMemo(() => algorithms.find((a) => a.id === selectedId) ?? algorithms[0], [selectedId]);

  return (
    <div className="grid gap-5 pb-16 md:grid-cols-[260px_1fr] md:pb-0">
      <aside className="card max-h-[70vh] overflow-auto p-3">
        {algorithms.map((algorithm) => (
          <button
            key={algorithm.id}
            onClick={() => setSelectedId(algorithm.id)}
            className={`mb-1 block w-full rounded px-3 py-2 text-left text-sm ${selected.id === algorithm.id ? 'bg-indigo-600' : 'hover:bg-slate-800'}`}
          >
            {algorithm.name}
          </button>
        ))}
      </aside>

      <article className="card space-y-4 p-6">
        <div>
          <h1 className="text-3xl font-bold">{selected.name}</h1>
          <p className="text-slate-300">{selected.longDescription}</p>
        </div>
        <div className="grid gap-3 text-sm sm:grid-cols-2">
          <p><strong>What it is:</strong> {selected.shortDescription}</p>
          <p><strong>How it works:</strong> {selected.pseudocode}</p>
          <p><strong>Best/Average/Worst:</strong> {selected.bestTime} / {selected.avgTime} / {selected.worstTime}</p>
          <p><strong>Space:</strong> {selected.space}</p>
          <p><strong>Stable:</strong> {selected.stable ? 'Yes' : 'No'} | <strong>In-place:</strong> {selected.inPlace ? 'Yes' : 'No'}</p>
          <p><strong>Adaptive:</strong> {selected.adaptive ? 'Yes' : 'No'} | <strong>Family:</strong> {selected.family}</p>
        </div>
        <section>
          <h2 className="mb-2 text-lg font-semibold">Use cases</h2>
          <ul className="list-disc space-y-1 pl-5 text-sm text-slate-300">{selected.useCases.map((u) => <li key={u}>{u}</li>)}</ul>
        </section>
        <section className="grid gap-4 sm:grid-cols-2">
          <div><h2 className="mb-2 text-lg font-semibold">Strengths</h2><ul className="list-disc pl-5 text-sm text-slate-300">{selected.strengths.map((s) => <li key={s}>{s}</li>)}</ul></div>
          <div><h2 className="mb-2 text-lg font-semibold">Weaknesses</h2><ul className="list-disc pl-5 text-sm text-slate-300">{selected.weaknesses.map((w) => <li key={w}>{w}</li>)}</ul></div>
        </section>
        <p className="rounded bg-slate-800 p-3 text-sm text-slate-300"><strong>Notes:</strong> {selected.notes || 'No additional notes.'}</p>
      </article>
    </div>
  );
}
