function tokenize(text) {
  return String(text || '')
    .toLowerCase()
    .split(/[^a-z0-9&]+/i)
    .map((t) => t.trim())
    .filter((t) => t.length >= 2);
}

function resourceFields(resource) {
  return [
    resource.title,
    resource.filename,
    resource.batch,
    resource.semester,
    resource.section,
    resource.subject && resource.subject.code,
    resource.subject && resource.subject.name,
    resource.resourceType,
    resource.extension,
  ];
}

/** Builds a token -> Set<resourceId> inverted index once, so search is O(query length), not O(n). */
export function buildSearchIndex(resources) {
  const index = new Map();
  for (const resource of resources) {
    const tokens = new Set();
    for (const field of resourceFields(resource)) {
      for (const token of tokenize(field)) tokens.add(token);
    }
    for (const token of tokens) {
      if (!index.has(token)) index.set(token, new Set());
      index.get(token).add(resource.id);
    }
  }
  return index;
}

/** Returns the set of resource ids matching every token in `query` (AND across tokens, prefix match per token). */
export function search(index, query) {
  const queryTokens = tokenize(query);
  if (queryTokens.length === 0) return null; // null = "no query filter applied"

  const keys = Array.from(index.keys());
  let result = null;

  for (const qt of queryTokens) {
    const matchingKeys = keys.filter((k) => k.startsWith(qt));
    const union = new Set();
    for (const key of matchingKeys) {
      for (const id of index.get(key)) union.add(id);
    }
    result = result === null ? union : intersect(result, union);
    if (result.size === 0) break;
  }
  return result || new Set();
}

function intersect(a, b) {
  const [small, large] = a.size <= b.size ? [a, b] : [b, a];
  const out = new Set();
  for (const item of small) if (large.has(item)) out.add(item);
  return out;
}
