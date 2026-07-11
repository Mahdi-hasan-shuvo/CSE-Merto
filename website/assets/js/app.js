import { loadData } from './data-store.js';
import { buildSearchIndex, search } from './search-engine.js';
import { defaultState, stateFromSearchParams, stateToSearchParams, applyFilters, hasActiveFilters, FACETS } from './filters.js';
import { renderGrid, renderSkeleton, escapeHtml } from './renderer.js';
import { initTheme } from './theme.js';
import { initNav } from './nav.js';
import { initPreview } from './preview.js';

const FACET_LABELS = {
  batch: 'Batch', subject: 'Subject', semester: 'Semester',
  section: 'Section', resourceType: 'Resource Type', extension: 'File Type',
};
const STATS_KEY = {
  batch: 'byBatch', subject: 'bySubject', semester: 'bySemester',
  section: 'bySection', resourceType: 'byResourceType', extension: 'byExtension',
};

function initChrome() {
  initTheme();
  initNav();
  return initPreview();
}

function suggestionItem(resource) {
  return `<li><a href="browse.html?q=${encodeURIComponent(resource.title)}">
    <span>${escapeHtml(resource.title)}</span>
    <span class="suggestion-meta">${escapeHtml(resource.batch)} · ${escapeHtml(resource.resourceType)}</span>
  </a></li>`;
}

function wireHeroSearch(resources, index) {
  const form = document.getElementById('hero-search-form');
  const input = document.getElementById('hero-search-input');
  const suggestionsBox = document.getElementById('hero-search-suggestions');
  if (!form || !input || !suggestionsBox) return;

  const byId = new Map(resources.map((r) => [r.id, r]));

  input.addEventListener('input', () => {
    const query = input.value.trim();
    if (query.length < 2) {
      suggestionsBox.hidden = true;
      suggestionsBox.innerHTML = '';
      return;
    }
    const ids = Array.from(search(index, query)).slice(0, 6);
    if (ids.length === 0) {
      suggestionsBox.hidden = true;
      return;
    }
    suggestionsBox.innerHTML = `<ul>${ids.map((id) => suggestionItem(byId.get(id))).join('')}</ul>`;
    suggestionsBox.hidden = false;
  });

  document.addEventListener('click', (event) => {
    if (!suggestionsBox.contains(event.target) && event.target !== input) suggestionsBox.hidden = true;
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const query = input.value.trim();
    window.location.href = `browse.html${query ? `?q=${encodeURIComponent(query)}` : ''}`;
  });
}

function fillStats(stats) {
  document.querySelectorAll('[data-stat]').forEach((el) => {
    const key = el.dataset.stat;
    if (key === 'total') el.textContent = stats.totalResources.toLocaleString();
    else if (key === 'batches') el.textContent = stats.byBatch.length.toLocaleString();
    else if (key === 'subjects') el.textContent = stats.bySubject.length.toLocaleString();
    else if (key === 'types') el.textContent = stats.byResourceType.length.toLocaleString();
  });
}

function tileIconSvg() {
  return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" stroke-linecap="round" stroke-linejoin="round"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}

function renderBentoGrid(containerId, entries, facet, { limit = 8 } = {}) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const items = entries.slice(0, limit);
  container.innerHTML = items
    .map((entry, i) => `
      <a class="bento-tile${i === 0 ? ' tile-wide' : ''}" href="browse.html?${facet}=${encodeURIComponent(entry.value)}">
        <span class="tile-icon">${tileIconSvg()}</span>
        <h3>${escapeHtml(entry.label)}</h3>
        <span class="tile-count">${entry.count} resource${entry.count === 1 ? '' : 's'}</span>
      </a>`)
    .join('');
}

function initHomePage(resources, stats, index, onPreview) {
  fillStats(stats);
  wireHeroSearch(resources, index);
  renderBentoGrid('browse-by-batch', stats.byBatch, 'batch');
  renderBentoGrid('browse-by-semester', stats.bySemester, 'semester');
  renderBentoGrid('browse-by-subject', stats.bySubject, 'subject', { limit: 8 });
  renderBentoGrid('browse-by-type', stats.byResourceType, 'resourceType');

  const recentContainer = document.getElementById('recently-added');
  if (recentContainer) renderGrid(recentContainer, resources.slice(0, 8), { onPreview });

  const featured = resources.filter((r) => r.featured);
  const featuredSection = document.getElementById('featured-section');
  const featuredContainer = document.getElementById('featured-grid');
  if (featuredSection && featuredContainer) {
    if (featured.length === 0) {
      featuredSection.hidden = true;
    } else {
      featuredSection.hidden = false;
      renderGrid(featuredContainer, featured, { onPreview });
    }
  }
}

function renderFilterGroup(facet, entries, activeSet) {
  const options = entries
    .map((entry) => `
      <label class="filter-option">
        <span class="cluster">
          <input type="checkbox" name="${facet}" value="${escapeHtml(entry.value)}" ${activeSet.has(entry.value) ? 'checked' : ''} />
          ${escapeHtml(entry.label)}
        </span>
        <span class="count">${entry.count}</span>
      </label>`)
    .join('');
  return `<div class="filter-group"><h3>${FACET_LABELS[facet]}</h3><div class="filter-options">${options}</div></div>`;
}

function renderActiveChips(state, onRemove) {
  const box = document.getElementById('active-filters');
  if (!box) return;
  const chips = [];
  if (state.q) chips.push({ label: `Search: "${state.q}"`, clear: () => { state.q = ''; } });
  for (const facet of FACETS) {
    for (const value of state[facet]) {
      chips.push({ label: value, clear: () => state[facet].delete(value) });
    }
  }
  box.innerHTML = chips
    .map((chip, i) => `<span class="filter-chip" data-chip="${i}">${escapeHtml(chip.label)}<button type="button" aria-label="Remove filter">&times;</button></span>`)
    .join('');
  box.querySelectorAll('[data-chip]').forEach((el, i) => {
    el.querySelector('button').addEventListener('click', () => {
      chips[i].clear();
      onRemove();
    });
  });
}

function initBrowsePage(resources, stats, index, onPreview) {
  const grid = document.getElementById('resource-grid');
  const panel = document.getElementById('filter-panel');
  const resultCount = document.getElementById('result-count');
  const sortSelect = document.getElementById('sort-select');
  const clearBtn = document.getElementById('clear-filters');
  const filterToggle = document.getElementById('filter-toggle-btn');
  const searchInput = document.getElementById('browse-search-input');

  let state = stateFromSearchParams(new URLSearchParams(window.location.search));

  function renderFilterPanel() {
    panel.innerHTML = FACETS
      .map((facet) => renderFilterGroup(facet, stats[STATS_KEY[facet]], state[facet]))
      .join('');
    panel.querySelectorAll('input[type="checkbox"]').forEach((box) => {
      box.addEventListener('change', () => {
        if (box.checked) state[box.name].add(box.value);
        else state[box.name].delete(box.value);
        render();
      });
    });
  }

  function render() {
    const filtered = applyFilters(resources, state, index);
    resultCount.textContent = `${filtered.length.toLocaleString()} resource${filtered.length === 1 ? '' : 's'} found`;
    renderGrid(grid, filtered, { onPreview });
    renderActiveChips(state, () => { renderFilterPanel(); render(); syncUrl(); });
    clearBtn.hidden = !hasActiveFilters(state);
    syncUrl();
  }

  function syncUrl() {
    const params = stateToSearchParams(state);
    const qs = params.toString();
    history.replaceState(null, '', qs ? `?${qs}` : window.location.pathname);
  }

  if (searchInput) {
    searchInput.value = state.q;
    let debounceTimer;
    searchInput.addEventListener('input', () => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => { state.q = searchInput.value.trim(); render(); }, 180);
    });
  }

  sortSelect.value = state.sort;
  sortSelect.addEventListener('change', () => { state.sort = sortSelect.value; render(); });

  clearBtn.addEventListener('click', () => {
    state = defaultState();
    if (searchInput) searchInput.value = '';
    sortSelect.value = 'newest';
    renderFilterPanel();
    render();
  });

  if (filterToggle && panel) {
    filterToggle.addEventListener('click', () => {
      const open = panel.classList.toggle('is-open');
      filterToggle.setAttribute('aria-expanded', String(open));
    });
  }

  renderFilterPanel();
  render();
}

async function main() {
  const onPreview = initChrome();
  const page = document.body.dataset.page;

  const grid = document.getElementById('resource-grid') || document.getElementById('recently-added');
  if (grid) renderSkeleton(grid);

  // loadData may invoke this callback twice (once from cache, once from the network). Event
  // listeners are only safe to attach once, so we fully initialize on the first call only; if
  // fresher data arrives afterward it's saved to cache for next load rather than live-patched
  // mid-session (stale-while-revalidate), which avoids double-registering listeners on elements
  // (sort select, search input, etc.) that a second init pass would not recreate.
  let initialized = false;
  await loadData(({ resources, stats }) => {
    if (initialized) return;
    initialized = true;
    const index = buildSearchIndex(resources);
    if (page === 'home') initHomePage(resources, stats, index, onPreview);
    else if (page === 'browse') initBrowsePage(resources, stats, index, onPreview);
  });
}

main();
