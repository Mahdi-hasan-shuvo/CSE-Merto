#!/usr/bin/env node
'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const { loadConfig } = require('./lib/config');
const { listTrackedFiles, lastCommitDate } = require('./lib/git-meta');
const { normalizeBatch, findSemester, findSubject, findSection, findResourceType, cleanTitle } = require('./lib/normalize');
const { validateResources } = require('./lib/validate');

// This script lives at website/scripts/generate-resources.js. The academic CSE-NN/ folders are
// siblings of website/, not children of it — so config/output paths resolve against `siteRoot`
// (website/), while the git-tracked-file walk and per-file stat/git-log calls resolve against
// `repoRoot` (one level up), since that's the actual root git repository.
const siteRoot = path.resolve(__dirname, '..');
const repoRoot = path.resolve(siteRoot, '..');

function shouldIgnore(relPath, compiled) {
  if (compiled.ignoreExact.has(relPath)) return true;
  return compiled.ignoreGlobRegexes.some((re) => re.test(relPath));
}

function encodePathForUrl(relPath) {
  return relPath.split('/').map(encodeURIComponent).join('/');
}

function buildResource(relPath, compiled, siteConfig) {
  const segments = relPath.split('/');
  const filename = segments[segments.length - 1];
  const folderSegments = segments.slice(1, -1);
  const extension = path.extname(filename).slice(1).toLowerCase();

  const { label: batch, structure } = normalizeBatch(segments[0], compiled);
  const semester = structure === 'subject-first' ? null : findSemester(folderSegments, filename, compiled);
  const subject = findSubject(structure, folderSegments, compiled);
  const section = findSection(relPath, compiled);
  const resourceType = findResourceType(relPath.toLowerCase(), extension, compiled);
  const title = cleanTitle(path.basename(filename, path.extname(filename)));

  const absPath = path.join(repoRoot, relPath);
  const stat = fs.statSync(absPath);
  const gitDate = lastCommitDate(repoRoot, relPath);
  const lastUpdated = gitDate || stat.mtime.toISOString();
  const lastUpdatedSource = gitDate ? 'git' : 'mtime';

  const encodedPath = encodePathForUrl(relPath);
  const { repoOwner, repoName, defaultBranch } = siteConfig;
  const viewUrl = `https://github.com/${repoOwner}/${repoName}/blob/${defaultBranch}/${encodedPath}`;
  const downloadUrl = `https://raw.githubusercontent.com/${repoOwner}/${repoName}/${defaultBranch}/${encodedPath}`;

  const id = crypto.createHash('sha1').update(relPath).digest('hex').slice(0, 12);

  return {
    id,
    title,
    filename,
    path: relPath,
    batch,
    semester,
    section,
    subject,
    resourceType,
    extension,
    sizeBytes: stat.size,
    lastUpdated,
    lastUpdatedSource,
    viewUrl,
    downloadUrl,
    featured: compiled.featured.has(relPath),
  };
}

/** Groups resources by a key, returning a sorted (by count desc) array ready for direct rendering. */
function groupCounts(records, keyFn, labelFn = (k) => k) {
  const map = new Map();
  for (const record of records) {
    const key = keyFn(record);
    if (key === null || key === undefined) continue;
    if (!map.has(key)) map.set(key, { value: key, label: labelFn(key, record), count: 0 });
    map.get(key).count += 1;
  }
  return Array.from(map.values()).sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
}

function buildStats(resources) {
  return {
    generatedAt: new Date().toISOString(),
    totalResources: resources.length,
    totalSizeBytes: resources.reduce((sum, r) => sum + r.sizeBytes, 0),
    byBatch: groupCounts(resources, (r) => r.batch),
    bySubject: groupCounts(resources, (r) => (r.subject ? r.subject.code : null), (_k, r) => r.subject.name),
    bySemester: groupCounts(resources, (r) => r.semester, (k) => `Semester ${k}`),
    bySection: groupCounts(resources, (r) => r.section),
    byResourceType: groupCounts(resources, (r) => r.resourceType),
    byExtension: groupCounts(resources, (r) => r.extension, (k) => k.toUpperCase()),
  };
}

function main() {
  const { siteConfig, compiled } = loadConfig(siteRoot);
  const allFiles = listTrackedFiles(repoRoot);

  const resources = [];
  const ignoredFiles = [];
  const notices = [];

  for (const relPath of allFiles) {
    if (shouldIgnore(relPath, compiled)) continue;

    const extension = path.extname(relPath).slice(1).toLowerCase();
    if (!extension || !compiled.extensionAllowlist.has(extension)) {
      ignoredFiles.push({ path: relPath, reason: extension ? 'unsupported-extension' : 'no-extension' });
      continue;
    }

    const resource = buildResource(relPath, compiled, siteConfig);
    if (!resource.subject) {
      notices.push(`No subject folder detected for "${relPath}" — showing as uncategorized.`);
    }
    resources.push(resource);
  }

  validateResources(resources);
  resources.sort((a, b) => (a.lastUpdated < b.lastUpdated ? 1 : -1));

  const stats = buildStats(resources);
  const buildReport = { generatedAt: stats.generatedAt, ignoredFiles, notices };

  const dataDir = path.join(siteRoot, 'assets', 'data');
  fs.mkdirSync(dataDir, { recursive: true });
  fs.writeFileSync(path.join(dataDir, 'resources.json'), JSON.stringify(resources, null, 2));
  fs.writeFileSync(path.join(dataDir, 'stats.json'), JSON.stringify(stats, null, 2));
  fs.writeFileSync(path.join(dataDir, 'build-report.json'), JSON.stringify(buildReport, null, 2));

  const summary = [
    `Indexed ${resources.length} resource(s) across ${Object.keys(stats.byBatch).length} batch(es).`,
    `Ignored ${ignoredFiles.length} tracked file(s) (unsupported/no extension).`,
    `${notices.length} uncategorized-subject notice(s).`,
  ].join('\n');
  console.log(summary);
  if (process.env.GITHUB_STEP_SUMMARY) {
    fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `\n## Resource index build\n\n${summary}\n`);
  }
}

main();
