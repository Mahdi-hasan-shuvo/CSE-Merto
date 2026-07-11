#!/usr/bin/env node
'use strict';
// Emits build-time static pages (one per real batch, one per real subject) plus sitemap.xml.
// These give crawlers and no-JS users real, indexable HTML with working View/Download links —
// the browse.html SPA is the full interactive experience these pages point back to.
const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const dataDir = path.join(rootDir, 'assets', 'data');

function escapeHtml(str) {
  return String(str ?? '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[ch]));
}

function slugify(str) {
  return String(str)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'general';
}

function formatBytes(bytes) {
  if (!bytes) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  const i = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  const value = bytes / 1024 ** i;
  return `${i === 0 ? value : value.toFixed(1)} ${units[i]}`;
}

function formatDate(iso) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return 'Unknown date';
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

function resourceCardHtml(resource) {
  const subject = resource.subject ? resource.subject.name : 'General';
  const semester = resource.semester ? `Semester ${resource.semester}` : null;
  const meta = [resource.batch, semester, resource.section !== 'General' ? resource.section : null, subject]
    .filter(Boolean)
    .map((m) => `<li class="tag">${escapeHtml(m)}</li>`)
    .join('');
  return `
    <article class="resource-card">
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
        <span>${formatBytes(resource.sizeBytes)} &middot; Updated ${formatDate(resource.lastUpdated)}</span>
        <span class="faint">${escapeHtml(resource.filename)}</span>
      </div>
      <div class="resource-actions">
        <a class="btn btn-sm btn-outline" href="${resource.viewUrl}" target="_blank" rel="noopener">View on GitHub</a>
        <a class="btn btn-sm btn-ghost" href="${resource.downloadUrl}" download>Download</a>
      </div>
    </article>`;
}

function pageShell({ title, description, canonicalUrl, breadcrumbs, heading, subheading, bodyHtml, jsonLd, siteConfig, filterFacet, filterValue }) {
  const breadcrumbHtml = breadcrumbs
    .map((crumb, i) => (i === breadcrumbs.length - 1
      ? `<span aria-current="page">${escapeHtml(crumb.label)}</span>`
      : `<a href="${crumb.href}">${escapeHtml(crumb.label)}</a><span aria-hidden="true">/</span>`))
    .join('\n      ');

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}" />
  <link rel="canonical" href="${canonicalUrl}" />
  <link rel="icon" type="image/svg+xml" href="../../assets/img/favicon.svg" />
  <link rel="icon" type="image/png" sizes="32x32" href="../../assets/img/favicon-32.png" />
  <meta name="theme-color" content="#2563eb" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="CSE-Merto" />
  <meta property="og:title" content="${escapeHtml(title)}" />
  <meta property="og:description" content="${escapeHtml(description)}" />
  <meta property="og:image" content="${siteConfig.siteUrl}assets/img/og-cover.png" />
  <meta property="og:url" content="${canonicalUrl}" />
  <meta name="twitter:card" content="summary_large_image" />
  <link rel="stylesheet" href="../../assets/css/tokens.css" />
  <link rel="stylesheet" href="../../assets/css/base.css" />
  <link rel="stylesheet" href="../../assets/css/components.css" />
  <link rel="stylesheet" href="../../assets/css/layout.css" />
  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
</head>
<body data-page="static-listing">
  <a class="skip-link" href="#main-content">Skip to content</a>
  <header class="site-nav">
    <div class="container nav-inner">
      <a class="brand" href="../../index.html">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" stroke-linecap="round" stroke-linejoin="round"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" stroke-linecap="round" stroke-linejoin="round"/></svg>
        CSE-Merto
      </a>
      <nav aria-label="Primary">
        <ul class="nav-links" data-open="false">
          <li><a href="../../index.html">Home</a></li>
          <li><a href="../../browse.html">Browse Resources</a></li>
          <li><a href="https://github.com/Mahdi-hasan-shuvo/CSE-Merto" target="_blank" rel="noopener">GitHub</a></li>
        </ul>
      </nav>
      <div class="nav-actions">
        <button type="button" class="btn btn-icon theme-toggle" data-action="toggle-theme" aria-pressed="false" aria-label="Toggle dark mode">
          <svg class="icon-moon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z"/></svg>
          <svg class="icon-sun" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" stroke-linecap="round"/></svg>
        </button>
        <button type="button" class="btn btn-icon btn-outline nav-toggle" aria-expanded="false" aria-label="Toggle menu">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke-linecap="round"/></svg>
        </button>
      </div>
    </div>
  </header>
  <main id="main-content" class="main-content section container">
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      ${breadcrumbHtml}
    </nav>
    <div class="section-head">
      <div><h1>${escapeHtml(heading)}</h1><p>${escapeHtml(subheading)}</p></div>
      <a class="btn btn-primary btn-sm" href="../../browse.html?${filterFacet}=${encodeURIComponent(filterValue)}">Open in full Browse &amp; Search →</a>
    </div>
    ${bodyHtml}
  </main>
  <footer class="site-footer">
    <div class="container footer-grid">
      <p>CSE-Merto is a student-run, open resource archive for Metropolitan University CSE students.</p>
      <ul class="footer-links">
        <li><a href="../../index.html">Home</a></li>
        <li><a href="https://github.com/Mahdi-hasan-shuvo/CSE-Merto" target="_blank" rel="noopener">GitHub</a></li>
      </ul>
    </div>
  </footer>
  <script type="module" src="../../assets/js/chrome.js"></script>
</body>
</html>
`;
}

function main() {
  const resources = JSON.parse(fs.readFileSync(path.join(dataDir, 'resources.json'), 'utf8'));
  const siteConfig = JSON.parse(fs.readFileSync(path.join(rootDir, 'config', 'site.json'), 'utf8'));

  const sitemapUrls = [
    { loc: siteConfig.siteUrl, lastmod: null },
    { loc: `${siteConfig.siteUrl}browse.html`, lastmod: null },
  ];

  // ---- Batch pages ----
  const byBatch = new Map();
  for (const r of resources) {
    if (!byBatch.has(r.batch)) byBatch.set(r.batch, []);
    byBatch.get(r.batch).push(r);
  }
  const batchesDir = path.join(rootDir, 'batches');
  fs.rmSync(batchesDir, { recursive: true, force: true });
  for (const [batch, items] of byBatch) {
    const slug = slugify(batch);
    const dir = path.join(batchesDir, slug);
    fs.mkdirSync(dir, { recursive: true });
    const canonicalUrl = `${siteConfig.siteUrl}batches/${slug}/`;
    const lastmod = items.reduce((max, r) => (r.lastUpdated > max ? r.lastUpdated : max), items[0].lastUpdated);
    const html = pageShell({
      title: `${batch} Resources — CSE-Merto`,
      description: `${items.length} notes, assignments, lab reports and question papers for ${batch} on CSE-Merto.`,
      canonicalUrl,
      breadcrumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Browse', href: '../../browse.html' }, { label: batch }],
      heading: batch,
      subheading: `${items.length} resource${items.length === 1 ? '' : 's'} in this batch`,
      bodyHtml: `<div class="resource-grid">${items.map(resourceCardHtml).join('')}</div>`,
      jsonLd: {
        '@context': 'https://schema.org', '@type': 'CollectionPage', name: `${batch} Resources`,
        url: canonicalUrl,
        mainEntity: { '@type': 'ItemList', itemListElement: items.map((r, i) => ({ '@type': 'ListItem', position: i + 1, url: r.viewUrl, name: r.title })) },
      },
      siteConfig,
      filterFacet: 'batch',
      filterValue: batch,
    });
    fs.writeFileSync(path.join(dir, 'index.html'), html);
    sitemapUrls.push({ loc: canonicalUrl, lastmod });
  }

  // ---- Subject pages ----
  const bySubject = new Map();
  for (const r of resources) {
    if (!r.subject) continue;
    const key = r.subject.code;
    if (!bySubject.has(key)) bySubject.set(key, { name: r.subject.name, items: [] });
    bySubject.get(key).items.push(r);
  }
  const subjectsDir = path.join(rootDir, 'subjects');
  fs.rmSync(subjectsDir, { recursive: true, force: true });
  for (const [code, { name, items }] of bySubject) {
    const slug = slugify(code);
    const dir = path.join(subjectsDir, slug);
    fs.mkdirSync(dir, { recursive: true });
    const canonicalUrl = `${siteConfig.siteUrl}subjects/${slug}/`;
    const lastmod = items.reduce((max, r) => (r.lastUpdated > max ? r.lastUpdated : max), items[0].lastUpdated);
    const html = pageShell({
      title: `${name} — CSE-Merto`,
      description: `${items.length} notes, assignments, lab reports and question papers for ${name} (${code}) on CSE-Merto.`,
      canonicalUrl,
      breadcrumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Browse', href: '../../browse.html' }, { label: name }],
      heading: name,
      subheading: `${items.length} resource${items.length === 1 ? '' : 's'} for ${code}`,
      bodyHtml: `<div class="resource-grid">${items.map(resourceCardHtml).join('')}</div>`,
      jsonLd: {
        '@context': 'https://schema.org', '@type': 'CollectionPage', name: `${name} Resources`,
        url: canonicalUrl,
        mainEntity: { '@type': 'ItemList', itemListElement: items.map((r, i) => ({ '@type': 'ListItem', position: i + 1, url: r.viewUrl, name: r.title })) },
      },
      siteConfig,
      filterFacet: 'subject',
      filterValue: code,
    });
    fs.writeFileSync(path.join(dir, 'index.html'), html);
    sitemapUrls.push({ loc: canonicalUrl, lastmod });
  }

  // ---- sitemap.xml ----
  const urlsXml = sitemapUrls
    .map((u) => `  <url>\n    <loc>${escapeHtml(u.loc)}</loc>${u.lastmod ? `\n    <lastmod>${u.lastmod.slice(0, 10)}</lastmod>` : ''}\n  </url>`)
    .join('\n');
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlsXml}\n</urlset>\n`;
  fs.writeFileSync(path.join(rootDir, 'sitemap.xml'), sitemap);

  console.log(`Generated ${byBatch.size} batch page(s), ${bySubject.size} subject page(s), and sitemap.xml (${sitemapUrls.length} URLs).`);
}

main();
