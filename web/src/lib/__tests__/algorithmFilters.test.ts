import { algorithms } from '../../data/algorithms';
import { defaultFilters, filterAlgorithms, pickAlgorithmsForComparison } from '../algorithmFilters';

describe('algorithm filters', () => {
  it('filters by stability and query', () => {
    const results = filterAlgorithms(algorithms, { ...defaultFilters, stable: true, query: 'merge' });
    expect(results.length).toBeGreaterThan(0);
    expect(results.every((algorithm) => algorithm.stable)).toBe(true);
    expect(results.some((algorithm) => algorithm.name === 'Merge Sort')).toBe(true);
  });

  it('filters non-comparison algorithms', () => {
    const results = filterAlgorithms(algorithms, { ...defaultFilters, comparisonBased: 'non-comparison' });
    expect(results.length).toBeGreaterThan(0);
    expect(results.every((algorithm) => !algorithm.comparisonBased)).toBe(true);
  });

  it('picks specific algorithm cards', () => {
    const picked = pickAlgorithmsForComparison(['quick', 'merge'], algorithms);
    expect(picked.map((item) => item.id).sort()).toEqual(['merge', 'quick']);
  });
});
