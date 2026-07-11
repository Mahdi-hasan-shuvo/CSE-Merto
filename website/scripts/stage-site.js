#!/usr/bin/env node
'use strict';
// Assembles the deployable _site/ directory from an explicit allowlist. Deliberately excludes
// every CSE-NN/ academic folder — View/Preview/Download all point at github.com/raw.githubusercontent.com
// URLs built from path data, so the ~300MB+ archive never needs to be part of the Pages artifact,
// keeping every deploy fast regardless of how large the archive grows.
const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const siteDir = path.join(rootDir, '_site');

const ALLOWLIST = ['index.html', 'browse.html', '404.html', 'assets', 'batches', 'subjects', 'robots.txt', 'sitemap.xml'];

function main() {
  fs.rmSync(siteDir, { recursive: true, force: true });
  fs.mkdirSync(siteDir, { recursive: true });

  for (const entry of ALLOWLIST) {
    const src = path.join(rootDir, entry);
    if (!fs.existsSync(src)) {
      console.warn(`stage-site: skipping missing "${entry}" (run generate-resources.js / generate-pages.js first)`);
      continue;
    }
    fs.cpSync(src, path.join(siteDir, entry), { recursive: true });
  }

  // Belt-and-suspenders: Actions-based Pages deploy bypasses Jekyll entirely, so this isn't
  // load-bearing, but it costs nothing and guards against ever switching deploy methods later.
  fs.writeFileSync(path.join(siteDir, '.nojekyll'), '');

  console.log(`Staged _site/ with: ${ALLOWLIST.join(', ')}`);
}

main();
