'use strict';
const { execFileSync } = require('child_process');

/** Lists every git-tracked file (relative, forward-slash paths) via `git ls-files -z`. */
function listTrackedFiles(rootDir) {
  const out = execFileSync('git', ['ls-files', '-z'], { cwd: rootDir, maxBuffer: 1024 * 1024 * 64 });
  return out
    .toString('utf8')
    .split('\0')
    .filter(Boolean);
}

/** Returns the ISO-8601 commit date of the most recent commit touching `relPath`, or null if none. */
function lastCommitDate(rootDir, relPath) {
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cI', '--', relPath], { cwd: rootDir });
    const value = out.toString('utf8').trim();
    return value || null;
  } catch {
    return null;
  }
}

module.exports = { listTrackedFiles, lastCommitDate };
