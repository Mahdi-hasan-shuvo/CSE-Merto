export function escapeHtml(str) {
  return String(str ?? '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[ch]));
}

export function formatBytes(bytes) {
  if (!bytes) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  const i = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  const value = bytes / 1024 ** i;
  return `${i === 0 ? value : value.toFixed(1)} ${units[i]}`;
}

export function formatDate(iso) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return 'Unknown date';
  return date.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
}

export function relativeTime(iso) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  const diffMs = Date.now() - date.getTime();
  const day = 86400000;
  const days = Math.round(diffMs / day);
  if (days <= 0) return 'Today';
  if (days === 1) return 'Yesterday';
  if (days < 30) return `${days} days ago`;
  if (days < 365) return `${Math.round(days / 30)} months ago`;
  return `${Math.round(days / 365)} years ago`;
}

export function cardHtml(resource) {
  const subject = resource.subject ? resource.subject.name : 'General';
  const semester = resource.semester ? `Semester ${resource.semester}` : null;
  const meta = [resource.batch, semester, resource.section !== 'General' ? resource.section : null, subject]
    .filter(Boolean)
    .map((m) => `<li class="tag">${escapeHtml(m)}</li>`)
    .join('');

  return `
    <article class="resource-card" data-resource-id="${resource.id}">
      <div class="resource-card-top">
        <div class="resource-icon" aria-hidden="true">${escapeHtml(resource.extension || '?')}</div>
        <div>
          <h3 class="resource-title">${escapeHtml(resource.title)}</h3>
          <ul class="resource-meta">
            <li class="tag tag-primary">${escapeHtml(resource.resourceType)}</li>
            ${meta}
          </ul>
        </div>
      </div>
      <div class="resource-footer">
        <span>${formatBytes(resource.sizeBytes)} &middot; ${escapeHtml(relativeTime(resource.lastUpdated))}</span>
        <span class="faint">${escapeHtml(resource.filename)}</span>
      </div>
      <div class="resource-actions">
        <button type="button" class="btn btn-sm btn-primary" data-action="preview">Preview</button>
        <a class="btn btn-sm btn-outline" href="${resource.viewUrl}" target="_blank" rel="noopener">View on GitHub</a>
        <a class="btn btn-sm btn-ghost" href="${resource.downloadUrl}" download>Download</a>
      </div>
    </article>`;
}

const PAGE_SIZE = 30;

/**
 * Renders `resources` into `container` in pages of PAGE_SIZE, loading more via IntersectionObserver
 * as the user scrolls near the bottom — keeps the DOM small regardless of result-set size.
 */
export function renderGrid(container, resources, { onPreview } = {}) {
  container.innerHTML = '';
  container.className = 'resource-grid';

  if (resources.length === 0) {
    renderEmptyState(container);
    return;
  }

  let cursor = 0;
  const sentinel = document.createElement('div');
  sentinel.className = 'load-more-sentinel';

  function appendNextPage() {
    const slice = resources.slice(cursor, cursor + PAGE_SIZE);
    const wrapper = document.createElement('div');
    wrapper.innerHTML = slice.map(cardHtml).join('');
    Array.from(wrapper.children).forEach((card) => container.insertBefore(card, sentinel));
    cursor += slice.length;
    if (cursor >= resources.length) observer.disconnect();
  }

  const observer = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) appendNextPage();
  });

  container.appendChild(sentinel);
  observer.observe(sentinel);
  appendNextPage();

  if (onPreview) {
    container.addEventListener('click', (event) => {
      const trigger = event.target.closest('[data-action="preview"]');
      if (!trigger) return;
      const card = trigger.closest('[data-resource-id]');
      const resource = resources.find((r) => r.id === card.dataset.resourceId);
      if (resource) onPreview(resource);
    });
  }
}

export function renderSkeleton(container, count = 9) {
  container.className = 'skeleton-grid';
  container.innerHTML = Array.from({ length: count }, () => '<div class="skeleton-card"></div>').join('');
}

export function renderEmptyState(container, { title = 'No resources match your filters', body = 'Try removing a filter or searching a different term.', actionHtml = '' } = {}) {
  container.className = '';
  container.innerHTML = `
    <div class="empty-state">
      <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
        <path d="M9 13h6M9 17h3M9 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9l-6-6H9Z" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M14 3v5a1 1 0 0 0 1 1h5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <h3>${escapeHtml(title)}</h3>
      <p>${escapeHtml(body)}</p>
      ${actionHtml}
    </div>`;
}
