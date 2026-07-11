import { escapeHtml, formatBytes, formatDate } from './renderer.js';

const IMAGE_EXT = new Set(['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg']);
// Rendered as escaped plain text only — never injected as live markup (an uploaded .html file
// must not be able to execute script in the site's origin).
const TEXT_EXT = new Set(['md', 'txt', 'c', 'cpp', 'h', 'hpp', 'py', 'java', 'js', 'html', 'csv']);
const MAX_TEXT_PREVIEW_BYTES = 2 * 1024 * 1024;

async function buildPreviewBody(resource) {
  if (resource.extension === 'pdf') {
    return `<embed src="${resource.downloadUrl}" type="application/pdf" width="100%" height="600" title="${escapeHtml(resource.title)}" />`;
  }
  if (IMAGE_EXT.has(resource.extension)) {
    return `<img src="${resource.downloadUrl}" alt="${escapeHtml(resource.title)}" loading="lazy" />`;
  }
  if (TEXT_EXT.has(resource.extension)) {
    if (resource.sizeBytes > MAX_TEXT_PREVIEW_BYTES) {
      return '<p>This file is too large to preview inline. Use View or Download below.</p>';
    }
    try {
      const res = await fetch(resource.downloadUrl);
      if (!res.ok) throw new Error(String(res.status));
      const text = await res.text();
      return `<pre><code>${escapeHtml(text.slice(0, 200000))}</code></pre>`;
    } catch {
      return '<p>Preview unavailable right now. Use View or Download below.</p>';
    }
  }
  return `<p>Preview isn't available for <strong>.${escapeHtml(resource.extension)}</strong> files in-browser. Use View or Download below.</p>`;
}

export function initPreview() {
  const dialog = document.getElementById('preview-dialog');
  if (!dialog) return async () => {};

  const titleEl = dialog.querySelector('#preview-title');
  const subtitleEl = dialog.querySelector('#preview-subtitle');
  const bodyEl = dialog.querySelector('#preview-body');
  const footerEl = dialog.querySelector('#preview-footer');

  dialog.querySelector('[data-action="close-preview"]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  return async function openPreview(resource) {
    titleEl.textContent = resource.title;
    subtitleEl.textContent = `${formatBytes(resource.sizeBytes)} · Updated ${formatDate(resource.lastUpdated)}`;
    bodyEl.innerHTML = '<p class="faint">Loading preview…</p>';
    footerEl.innerHTML = `
      <a class="btn btn-outline" href="${resource.viewUrl}" target="_blank" rel="noopener">View on GitHub</a>
      <a class="btn btn-primary" href="${resource.downloadUrl}" download>Download</a>`;
    dialog.showModal();
    bodyEl.innerHTML = await buildPreviewBody(resource);
  };
}
