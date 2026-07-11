const CACHE_KEY = 'cse-merto-cache-v1';

async function fetchJson(url) {
  const res = await fetch(url, { cache: 'no-cache' });
  if (!res.ok) throw new Error(`Failed to fetch ${url}: ${res.status}`);
  return res.json();
}

function readCache() {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function writeCache(payload) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(payload));
  } catch {
    /* storage full/unavailable — fine, cache is a pure optimization */
  }
}

/**
 * Loads resources.json + stats.json. Calls onData(payload) immediately with a cached
 * copy if one exists (fast paint), then again once the network copy arrives if it's newer.
 */
export async function loadData(onData) {
  const cached = readCache();
  if (cached) onData(cached, true);

  const [resources, stats] = await Promise.all([
    fetchJson('assets/data/resources.json'),
    fetchJson('assets/data/stats.json'),
  ]);

  const payload = { resources, stats };
  if (!cached || cached.stats.generatedAt !== stats.generatedAt) {
    writeCache(payload);
    onData(payload, false);
  }
  return payload;
}
