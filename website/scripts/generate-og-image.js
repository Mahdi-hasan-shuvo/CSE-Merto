#!/usr/bin/env node
'use strict';
// Renders the static assets/img/og-cover.png social-preview card. Uses a hand-rolled 5x7 bitmap
// font (only the glyphs the wordmark needs) + the same rounded-rect rasterizer as
// generate-icons.js, so no external image/font tool is required to regenerate this asset.
const fs = require('fs');
const path = require('path');
const { encodePng } = require('./lib/png');

const WIDTH = 1200;
const HEIGHT = 630;
const SUPERSAMPLE = 4;

// 5x7 dot-matrix glyphs, only for the characters the "CSE-MERTO" wordmark uses.
const FONT = {
  C: ['.###.', '#...#', '#....', '#....', '#....', '#...#', '.###.'],
  S: ['.####', '#....', '#....', '.###.', '....#', '....#', '####.'],
  E: ['#####', '#....', '#....', '####.', '#....', '#....', '#####'],
  M: ['#...#', '##.##', '#.#.#', '#...#', '#...#', '#...#', '#...#'],
  R: ['####.', '#...#', '#...#', '####.', '#.#..', '#..#.', '#...#'],
  T: ['#####', '..#..', '..#..', '..#..', '..#..', '..#..', '..#..'],
  O: ['.###.', '#...#', '#...#', '#...#', '#...#', '#...#', '.###.'],
  '-': ['.....', '.....', '.....', '#####', '.....', '.....', '.....'],
};

function pointInRoundedRect(px, py, rx, ry, rw, rh, radius) {
  if (px < rx || px > rx + rw || py < ry || py > ry + rh) return false;
  const nearestX = Math.min(Math.max(px, rx + radius), rx + rw - radius);
  const nearestY = Math.min(Math.max(py, ry + radius), ry + rh - radius);
  const dx = px - nearestX;
  const dy = py - nearestY;
  return dx * dx + dy * dy <= radius * radius;
}

function blend(buffer, width, x, y, r, g, b, alpha01) {
  if (alpha01 <= 0 || x < 0 || y < 0 || x >= width) return;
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

function drawText(buffer, width, height, text, x, y, cell, color) {
  let cursorX = x;
  for (const ch of text) {
    const glyph = FONT[ch.toUpperCase()];
    if (glyph) {
      for (let row = 0; row < glyph.length; row++) {
        for (let col = 0; col < glyph[row].length; col++) {
          if (glyph[row][col] === '#') {
            fillRoundedRect(buffer, width, height, [cursorX + col * cell, y + row * cell, cell * 0.92, cell * 0.92, cell * 0.18], color);
          }
        }
      }
    }
    cursorX += 6 * cell; // 5 columns + 1 column gap
  }
  return cursorX;
}

function renderStack(buffer, width, height, x, y, scale, color) {
  fillRoundedRect(buffer, width, height, [x, y, 240 * scale, 300 * scale, 52 * scale], [...color, 255]);
  const pageW = 96 * scale, pageH = 120 * scale, pageR = 14 * scale;
  const offsets = [
    [x + 64 * scale, y + 48 * scale, [214, 224, 238]],
    [x + 80 * scale, y + 68 * scale, [237, 241, 246]],
    [x + 96 * scale, y + 88 * scale, [255, 255, 255]],
  ];
  offsets.forEach(([ox, oy, rgb]) => {
    fillRoundedRect(buffer, width, height, [ox, oy, pageW, pageH, pageR], [...rgb, 255]);
  });
}

function main() {
  const buffer = Buffer.alloc(WIDTH * HEIGHT * 4, 0);

  // Deep navy background matching the dark theme's --color-bg, so the card feels on-brand.
  fillRoundedRect(buffer, WIDTH, HEIGHT, [0, 0, WIDTH, HEIGHT, 0], [11, 18, 32, 255]);
  // Soft brand-blue accent glow, top-right (drawn as a big soft circle).
  fillRoundedRect(buffer, WIDTH, HEIGHT, [780, -260, 640, 640, 320], [37, 99, 235, 60]);
  fillRoundedRect(buffer, WIDTH, HEIGHT, [-160, 360, 520, 520, 260], [234, 88, 12, 90]);

  renderStack(buffer, WIDTH, HEIGHT, 120, 150, 1.05, [37, 99, 235]);

  drawText(buffer, WIDTH, HEIGHT, 'CSE-MERTO', 118, 470, 16, [248, 250, 252, 255]);

  const png = encodePng(WIDTH, HEIGHT, buffer);
  const outPath = path.resolve(__dirname, '..', 'assets', 'img', 'og-cover.png');
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, png);
  console.log(`Wrote ${outPath} (${WIDTH}x${HEIGHT})`);
}

main();
