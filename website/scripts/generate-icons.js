#!/usr/bin/env node
'use strict';
// Renders the site's favicon/app icons as PNGs using a tiny hand-rolled rasterizer + the
// zero-dependency PNG encoder in lib/png.js — no external image tool is required to regenerate
// these if the brand color ever changes.
const fs = require('fs');
const path = require('path');
const { encodePng } = require('./lib/png');

const SUPERSAMPLE = 4;

function pointInRoundedRect(px, py, rx, ry, rw, rh, radius) {
  if (px < rx || px > rx + rw || py < ry || py > ry + rh) return false;
  const nearestX = Math.min(Math.max(px, rx + radius), rx + rw - radius);
  const nearestY = Math.min(Math.max(py, ry + radius), ry + rh - radius);
  const dx = px - nearestX;
  const dy = py - nearestY;
  return dx * dx + dy * dy <= radius * radius;
}

function blend(buffer, width, x, y, r, g, b, alpha01) {
  if (alpha01 <= 0) return;
  const i = (y * width + x) * 4;
  const dstA = buffer[i + 3] / 255;
  const outA = alpha01 + dstA * (1 - alpha01);
  if (outA <= 0) return;
  buffer[i] = Math.round((r * alpha01 + buffer[i] * dstA * (1 - alpha01)) / outA);
  buffer[i + 1] = Math.round((g * alpha01 + buffer[i + 1] * dstA * (1 - alpha01)) / outA);
  buffer[i + 2] = Math.round((b * alpha01 + buffer[i + 2] * dstA * (1 - alpha01)) / outA);
  buffer[i + 3] = Math.round(outA * 255);
}

function fillRoundedRect(buffer, width, height, [rx, ry, rw, rh, radius], [r, g, b, a]) {
  const minX = Math.max(0, Math.floor(rx));
  const maxX = Math.min(width - 1, Math.ceil(rx + rw));
  const minY = Math.max(0, Math.floor(ry));
  const maxY = Math.min(height - 1, Math.ceil(ry + rh));
  for (let y = minY; y <= maxY; y++) {
    for (let x = minX; x <= maxX; x++) {
      let inside = 0;
      for (let sy = 0; sy < SUPERSAMPLE; sy++) {
        for (let sx = 0; sx < SUPERSAMPLE; sx++) {
          const px = x + (sx + 0.5) / SUPERSAMPLE;
          const py = y + (sy + 0.5) / SUPERSAMPLE;
          if (pointInRoundedRect(px, py, rx, ry, rw, rh, radius)) inside++;
        }
      }
      const coverage = inside / (SUPERSAMPLE * SUPERSAMPLE);
      if (coverage > 0) blend(buffer, width, x, y, r, g, b, (a / 255) * coverage);
    }
  }
}

/** Brand mark: a rounded blue square with three offset white "pages" suggesting a document stack. */
function renderIcon(size) {
  const buffer = Buffer.alloc(size * size * 4, 0);
  const PRIMARY = [37, 99, 235];
  fillRoundedRect(buffer, size, size, [0, 0, size, size, size * 0.22], [...PRIMARY, 255]);

  const pageW = size * 0.4;
  const pageH = size * 0.5;
  const pageRadius = size * 0.06;
  const offsets = [
    [size * 0.27, size * 0.2],
    [size * 0.33, size * 0.28],
    [size * 0.39, size * 0.36],
  ];
  offsets.forEach(([ox, oy], i) => {
    const shade = i === offsets.length - 1 ? 255 : 210 + i * 15;
    fillRoundedRect(buffer, size, size, [ox, oy, pageW, pageH, pageRadius], [shade, shade, shade, 255]);
  });

  return buffer;
}

function main() {
  const outDir = path.resolve(__dirname, '..', 'assets', 'img');
  fs.mkdirSync(outDir, { recursive: true });

  const targets = [
    { file: 'favicon-32.png', size: 32 },
    { file: 'favicon-48.png', size: 48 },
    { file: 'apple-touch-icon.png', size: 180 },
    { file: 'icon-512.png', size: 512 },
  ];
  for (const { file, size } of targets) {
    const png = encodePng(size, size, renderIcon(size));
    fs.writeFileSync(path.join(outDir, file), png);
    console.log(`Wrote ${file} (${size}x${size})`);
  }
}

main();
