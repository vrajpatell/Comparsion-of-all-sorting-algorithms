export function AboutPage(): JSX.Element {
  return (
    <div className="space-y-4 pb-16 md:pb-0">
      <h1 className="text-3xl font-bold">About & project history</h1>
      <article className="card space-y-3 p-5 text-slate-300">
        <p>
          This repository began as a Java/NetBeans sorting comparison project and keeps that original implementation under
          <code className="mx-1 rounded bg-slate-800 px-2 py-1">/sorting</code> as a historical reference.
        </p>
        <p>
          The new <code className="mx-1 rounded bg-slate-800 px-2 py-1">/web</code> app modernizes the experience with React,
          TypeScript, responsive UI, and educational comparison workflows.
        </p>
      </article>
    </div>
  );
}
