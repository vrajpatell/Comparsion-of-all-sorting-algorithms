import { algorithms } from '../data/algorithms';

export function AlgorithmsPage(): JSX.Element {
  return (
    <div className="space-y-5 pb-16 md:pb-0">
      <h1 className="text-3xl font-bold">Algorithm catalog</h1>
      <p className="text-slate-300">This catalog focuses on major classical, practical, and educational sorting algorithms.</p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {algorithms.map((algorithm) => (
          <article key={algorithm.id} className="card p-4">
            <div className="mb-2 flex items-center justify-between">
              <h2 className="font-semibold">{algorithm.name}</h2>
              <span className="rounded bg-slate-800 px-2 py-1 text-xs">{algorithm.family}</span>
            </div>
            <p className="mb-3 text-sm text-slate-300">{algorithm.shortDescription}</p>
            <dl className="grid grid-cols-2 gap-2 text-xs text-slate-400">
              <div><dt>Avg</dt><dd>{algorithm.avgTime}</dd></div>
              <div><dt>Space</dt><dd>{algorithm.space}</dd></div>
              <div><dt>Stable</dt><dd>{algorithm.stable ? 'Yes' : 'No'}</dd></div>
              <div><dt>Status</dt><dd>{algorithm.implementationStatus}</dd></div>
            </dl>
          </article>
        ))}
      </div>
    </div>
  );
}
