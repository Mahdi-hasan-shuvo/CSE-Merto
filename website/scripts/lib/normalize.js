'use strict';

/** Normalizes a raw top-level folder name (e.g. "CSE- 56") into a canonical batch label + structure mode. */
function normalizeBatch(rawSegment, compiled) {
  const match = compiled.batchFolderRegex.exec(rawSegment);
  const label = match ? compiled.batchLabelTemplate.replace('$1', match[1]) : rawSegment.trim();
  const override = compiled.batchOverrides[label];
  const structure = (override && override.structure) || compiled.batchDefaultStructure;
  return { label, structure };
}

/** Scans folder segments then the filename for the first token matching a known semester pattern. */
function findSemester(folderSegments, filename, compiled) {
  for (const segment of folderSegments) {
    for (const entry of compiled.semesterPatterns) {
      if (entry.regex.test(segment)) return entry.semester;
    }
  }
  for (const entry of compiled.semesterPatterns) {
    if (entry.regex.test(filename)) return entry.semester;
  }
  return null;
}

function matchesAnyResourceTypeRule(text, compiled) {
  return compiled.resourceTypeRules.some((rule) => rule.regex.test(text));
}

function normalizeSubjectName(rawSegment, compiled) {
  const known = compiled.subjects.find((subject) => subject.aliasRegexes.some((re) => re.test(rawSegment)));
  if (known) return { code: known.code, name: known.name };
  const clean = rawSegment.trim();
  return { code: clean, name: clean };
}

/**
 * Determines the subject for a file, given its batch's structure mode.
 * subject-first (e.g. CSE-62): the first folder segment after the batch IS the subject.
 * semester-first (default): the subject is the first remaining folder segment that is neither
 * a recognized semester token nor itself a resource-type hint (e.g. a "RESULTS" folder).
 */
function findSubject(structure, folderSegments, compiled) {
  if (structure === 'subject-first') {
    const [first] = folderSegments;
    return first ? normalizeSubjectName(first, compiled) : null;
  }
  for (const segment of folderSegments) {
    const isSemesterToken = compiled.semesterPatterns.some((entry) => entry.regex.test(segment));
    if (isSemesterToken) continue;
    if (matchesAnyResourceTypeRule(segment, compiled)) continue;
    return normalizeSubjectName(segment, compiled);
  }
  return null;
}

/** Section has no signal anywhere in the current archive; this only ever fires for explicit patterns. */
function findSection(fullRelPath, compiled) {
  if (!compiled.sectionRegex) return compiled.sectionFallback;
  const match = compiled.sectionRegex.exec(fullRelPath);
  return match ? match[1].toUpperCase() : compiled.sectionFallback;
}

/** Resource type: first matching keyword rule against the full path wins, else extension fallback. */
function findResourceType(fullRelPathLower, extension, compiled) {
  for (const rule of compiled.resourceTypeRules) {
    if (rule.regex.test(fullRelPathLower)) return rule.type;
  }
  return compiled.extensionTypeFallback[extension] || compiled.resourceTypeDefault;
}

/**
 * Cleans a filename (without extension) into a display title: underscores become spaces, and
 * hyphens become spaces UNLESS flanked by digits on both sides (preserves IDs like "251-115-030").
 */
function cleanTitle(filenameNoExt) {
  const spaced = filenameNoExt.replace(/_/g, ' ');
  const hyphensHandled = spaced.replace(/-/g, (_match, offset, str) => {
    const prev = str[offset - 1];
    const next = str[offset + 1];
    return prev && next && /\d/.test(prev) && /\d/.test(next) ? '-' : ' ';
  });
  return hyphensHandled.replace(/\s+/g, ' ').trim();
}

module.exports = {
  normalizeBatch,
  findSemester,
  findSubject,
  findSection,
  findResourceType,
  cleanTitle,
};
