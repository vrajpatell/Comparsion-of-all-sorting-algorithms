import { ArrayPattern, VisualMetrics } from '../types/algorithm';

export interface VisualStep {
  values: number[];
  metrics: VisualMetrics;
  activeIndices: number[];
}

export interface VisualizerControls {
  speedMs: number;
  shouldStop: () => boolean;
  onStep: (step: VisualStep) => Promise<void>;
}

export function generateArray(size: number, pattern: ArrayPattern): number[] {
  const base = Array.from({ length: size }, () => Math.floor(Math.random() * 100) + 1);
  switch (pattern) {
    case 'nearly-sorted': {
      const sorted = [...base].sort((a, b) => a - b);
      for (let i = 0; i < Math.max(1, Math.floor(size * 0.1)); i += 1) {
        const a = Math.floor(Math.random() * size);
        const b = Math.floor(Math.random() * size);
        [sorted[a], sorted[b]] = [sorted[b], sorted[a]];
      }
      return sorted;
    }
    case 'reversed':
      return [...base].sort((a, b) => b - a);
    case 'few-unique':
      return Array.from({ length: size }, () => [10, 30, 50, 70, 90][Math.floor(Math.random() * 5)]);
    default:
      return base;
  }
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function runBubbleSort(input: number[], controls: VisualizerControls): Promise<void> {
  const values = [...input];
  const metrics: VisualMetrics = { comparisons: 0, swaps: 0, writes: 0, elapsedMs: 0 };
  const start = performance.now();

  for (let i = 0; i < values.length - 1 && !controls.shouldStop(); i += 1) {
    for (let j = 0; j < values.length - 1 - i && !controls.shouldStop(); j += 1) {
      metrics.comparisons += 1;
      if (values[j] > values[j + 1]) {
        [values[j], values[j + 1]] = [values[j + 1], values[j]];
        metrics.swaps += 1;
        metrics.writes += 2;
      }
      metrics.elapsedMs = performance.now() - start;
      await controls.onStep({ values: [...values], metrics: { ...metrics }, activeIndices: [j, j + 1] });
      await sleep(controls.speedMs);
    }
  }
}

export async function runInsertionSort(input: number[], controls: VisualizerControls): Promise<void> {
  const values = [...input];
  const metrics: VisualMetrics = { comparisons: 0, swaps: 0, writes: 0, elapsedMs: 0 };
  const start = performance.now();

  for (let i = 1; i < values.length && !controls.shouldStop(); i += 1) {
    const key = values[i];
    let j = i - 1;

    while (j >= 0 && !controls.shouldStop()) {
      metrics.comparisons += 1;
      if (values[j] <= key) break;
      values[j + 1] = values[j];
      metrics.writes += 1;
      metrics.elapsedMs = performance.now() - start;
      await controls.onStep({ values: [...values], metrics: { ...metrics }, activeIndices: [j, j + 1] });
      await sleep(controls.speedMs);
      j -= 1;
    }

    values[j + 1] = key;
    metrics.writes += 1;
    metrics.elapsedMs = performance.now() - start;
    await controls.onStep({ values: [...values], metrics: { ...metrics }, activeIndices: [j + 1] });
    await sleep(controls.speedMs);
  }
}
