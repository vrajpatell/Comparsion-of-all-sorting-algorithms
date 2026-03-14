import { SortingAlgorithm } from '../types/algorithm';

export interface FilterState {
  query: string;
  stable: boolean;
  inPlace: boolean;
  comparisonBased: 'all' | 'comparison' | 'non-comparison';
  recursive: boolean;
  iterative: boolean;
  adaptive: boolean;
  focus: 'all' | 'practical' | 'educational';
}

export const defaultFilters: FilterState = {
  query: '',
  stable: false,
  inPlace: false,
  comparisonBased: 'all',
  recursive: false,
  iterative: false,
  adaptive: false,
  focus: 'all'
};

export function filterAlgorithms(algorithms: SortingAlgorithm[], filters: FilterState): SortingAlgorithm[] {
  const query = filters.query.trim().toLowerCase();

  return algorithms.filter((algorithm) => {
    if (query && !algorithm.name.toLowerCase().includes(query) && !algorithm.family.toLowerCase().includes(query)) {
      return false;
    }
    if (filters.stable && !algorithm.stable) return false;
    if (filters.inPlace && !algorithm.inPlace) return false;
    if (filters.recursive && !algorithm.recursive) return false;
    if (filters.iterative && algorithm.recursive) return false;
    if (filters.adaptive && !algorithm.adaptive) return false;

    if (filters.comparisonBased === 'comparison' && !algorithm.comparisonBased) return false;
    if (filters.comparisonBased === 'non-comparison' && algorithm.comparisonBased) return false;

    if (filters.focus === 'practical' && !algorithm.tags.includes('practical')) return false;
    if (filters.focus === 'educational' && !algorithm.tags.includes('educational')) return false;

    return true;
  });
}

export function pickAlgorithmsForComparison(ids: string[], algorithms: SortingAlgorithm[]): SortingAlgorithm[] {
  const idSet = new Set(ids);
  return algorithms.filter((algorithm) => idSet.has(algorithm.id));
}
