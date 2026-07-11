'use strict';

/**
 * Validates the assembled resource list before it's written to disk. Throws on the first hard
 * failure so CI fails loudly rather than shipping a broken or empty index.
 */
function validateResources(resources) {
  if (resources.length === 0) {
    throw new Error('Validation error: zero resources were found — refusing to write an empty index ' +
      '(check extensionAllowlist / ignore rules in config/resource-mapping.json).');
  }

  const seenPaths = new Set();
  const seenIds = new Set();

  for (const resource of resources) {
    if (seenPaths.has(resource.path)) {
      throw new Error(`Validation error: duplicate resource path "${resource.path}"`);
    }
    seenPaths.add(resource.path);

    if (seenIds.has(resource.id)) {
      throw new Error(`Validation error: duplicate resource id "${resource.id}" for path "${resource.path}"`);
    }
    seenIds.add(resource.id);

    const decoded = resource.path
      .split('/')
      .map((segment) => decodeURIComponent(encodeURIComponent(segment)))
      .join('/');
    if (decoded !== resource.path) {
      throw new Error(`Validation error: URL encode/decode round-trip failed for path "${resource.path}"`);
    }

    if (!resource.viewUrl.startsWith('https://github.com/')) {
      throw new Error(`Validation error: unexpected viewUrl shape for "${resource.path}": ${resource.viewUrl}`);
    }
    if (!resource.downloadUrl.startsWith('https://raw.githubusercontent.com/')) {
      throw new Error(`Validation error: unexpected downloadUrl shape for "${resource.path}": ${resource.downloadUrl}`);
    }
  }
}

module.exports = { validateResources };
