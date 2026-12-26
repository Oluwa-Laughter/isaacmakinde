/** Letters drawn as cells on an N by N grid, for the mark in the hero. */
export const N = 48;
const TOP = 13;
const HEIGHT = 22;
const cache = new Map();

function canvas(width) {
  const c = document.createElement("canvas");
  c.width = width;
  c.height = N;
  return c.getContext("2d", { willReadFrequently: true });
}
function read(g, width) {
  const { data } = g.getImageData(0, 0, width, N);
  const cells = [];
  for (let x = 0; x < width; x++) for (let y = 0; y < N; y++) if (data[(y * width + x) * 4 + 3] > 120) cells.push([x, y]);
  return cells;
}

/** The IM monogram has its own drawing. Every other pair is set in Manrope. */
function monogram() {
  const g = canvas(N);
  g.fillRect(7, TOP, 7, HEIGHT);
  g.beginPath();
  [[17, 13], [24, 13], [29.5, 25], [35, 13], [42, 13], [42, 35], [35.5, 35], [35.5, 22.5], [31.4, 32], [27.6, 32], [23.5, 22.5], [23.5, 35], [17, 35]]
    .forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
  g.closePath();
  g.fill();
  return read(g, N);
}

function letter(char, squeeze) {
  const g = canvas(80);
  g.font = "800 30px Manrope, sans-serif";
  g.lineWidth = 1.6;
  g.lineJoin = "round";
  g.textBaseline = "alphabetic";
  g.setTransform(squeeze, 0, 0, 1, 10, 0);
  g.fillText(char, 0, TOP + HEIGHT);
  g.strokeText(char, 0, TOP + HEIGHT);
  // Drop lone cells that rounding leaves on the corners.
  const all = read(g, 80);
  const taken = new Set(all.map(String));
  const cells = all.filter(([x, y]) => [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([a, b]) => taken.has(`${x + a},${y + b}`)).length > 1);
  const left = Math.min(...cells.map(([x]) => x));
  return { cells: cells.map(([x, y]) => [x - left, y]), width: Math.max(...cells.map(([x]) => x)) - left + 1 };
}

export function pairCells(pair) {
  if (cache.has(pair)) return cache.get(pair);
  let cells;
  if (pair === "IM") cells = monogram();
  else {
    const gap = 3;
    const room = 42;
    let [a, b] = [...pair].map((c) => letter(c, 1));
    const total = a.width + gap + b.width;
    if (total > room) [a, b] = [...pair].map((c) => letter(c, (room - gap) / (total - gap)));
    const start = Math.round((N - (a.width + gap + b.width)) / 2);
    cells = [...a.cells.map(([x, y]) => [x + start, y]), ...b.cells.map(([x, y]) => [x + start + a.width + gap, y])];
  }
  cache.set(pair, cells);
  return cells;
}
