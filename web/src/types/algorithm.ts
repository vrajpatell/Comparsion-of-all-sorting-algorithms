export type AlgorithmFamily =
  | 'exchange'
  | 'insertion'
  | 'selection'
  | 'divide-and-conquer'
  | 'non-comparison'
  | 'hybrid'
  | 'distribution'
  | 'parallel'
  | 'academic';

export type ImplementationStatus = 'implemented' | 'educational-summary' | 'educational-only';

export interface SortingAlgorithm {
  id: string;
  name: string;
  family: AlgorithmFamily;
  shortDescription: string;
  longDescription: string;
  bestTime: string;
  avgTime: string;
  worstTime: string;
  space: string;
  stable: boolean;
  inPlace: boolean;
  adaptive: boolean;
  comparisonBased: boolean;
  recursive: boolean;
  practicalScore: number;
  educationalScore: number;
  useCases: string[];
  strengths: string[];
  weaknesses: string[];
  pseudocode: string;
  notes: string;
  implementationStatus: ImplementationStatus;
  visualizationSupported: boolean;
  tags: ('practical' | 'educational' | 'niche')[];
}

export type ArrayPattern = 'random' | 'nearly-sorted' | 'reversed' | 'few-unique';

export interface VisualMetrics {
  comparisons: number;
  swaps: number;
  writes: number;
  elapsedMs: number;
}
