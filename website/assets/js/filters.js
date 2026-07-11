import { search } from './search-engine.js';

export const FACETS = ['batch', 'subject', 'semester', 'section', 'resourceType', 'extension'];

export function defaultState() {
  return {
    q: '',
    sort: 'newest',
    batch: new Set(),
    subject: new Set(),
    semester: new Set(),
    section: new Set(),
    resourceType: new Set(),
    extension: new Set(),
  };
}

export function stateFromSearchParams(params) {
  const state = defaultState();
  state.q = params.get('q') || '';
  state.sort = params.get('sort') || 'newest';
  for (const facet of FACETS) {
    const raw = params.get(facet);
    if (raw) raw.split(',').forEach((v) => state[facet].add(v));
  }
  return state;
}

export function stateToSearchParams(state) {
  const params = new URLSearchParams();
  if (state.q) params.set('q', state.q);
  if (state.sort && state.sort !== 'newest') params.set('sort', state.sort);
  for (const facet of FACETS) {
    if (state[facet].size > 0) params.set(facet, Array.from(state[facet]).join(','));
  }
  return params;
}

function facetValue(resource, facet) {
  if (facet === 'subject') return resource.subject ? resource.subject.code : null;
  return resource[facet];
}

const SORTERS = {
  newest: (a, b) => (a.lastUpdated < b.lastUpdated ? 1 : -1),
  oldest: (a, b) => (a.lastUpdated > b.lastUpdated ? 1 : -1),
  name: (a, b) => a.title.localeCompare(b.title),
  size: (a, b) => b.sizeBytes - a.sizeBytes,
  type: (a, b) => a.resourceType.localeCompare(b.resourceType) || a.title.localeCompare(b.title),
};

/** Applies free-text search (via the inverted index) + facet filters + sort, returning a fresh array. */
export function applyFilters(resources, state, searchIndex) {
  const matchedIds = state.q ? search(searchIndex, state.q) : null;

  const filtered = resources.filter((resource) => {
    if (matchedIds && !matchedIds.has(resource.id)) return false;
    for (const facet of FACETS) {
      if (state[facet].size === 0) continue;
      const value = facetValue(resource, facet);
      if (!value || !state[facet].has(value)) return false;
    }
    return true;
  });

  const sorter = SORTERS[state.sort] || SORTERS.newest;
  return filtered.sort(sorter);
}

export function hasActiveFilters(state) {
  return Boolean(state.q) || FACETS.some((f) => state[f].size > 0);
}
