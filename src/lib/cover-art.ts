// The art on a cover, for a story without a photograph. Plain geometry in navy, red, white and light grey: no words, no numbers,
// no pictures. Pure functions; src/lib/covers.ts decides which story gets which design.
//
// A design ("family") is drawn from a few hand-set choices that the story's slug picks between (which corner it grows from, which way
// it faces, how thick the bands are), so every story keeps its own look and every design still looks drawn, not scattered.
// Each design is drawn twice: once for a wide box (a 3:2 or 16:9 card) and once for a square one (a thumbnail). Both use the same
// choices, so the thumbnail is recognisably the same cover. Shapes carry a role class (g ground, a main, b second, c accent);
// the colouring (a "recipe", in global.css) says which colour each role is.

export type Role = 'g' | 'a' | 'b' | 'c';
export type Rng = () => number;
export interface Frame { w: number; h: number }
export interface Family { name: string; choose: (r: Rng) => any; draw: (f: Frame, p: any) => string }

/** 32-bit FNV-1a hash of a string. */
export const hash = (s: string): number => { let h = 2166136261; for (const ch of s) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
/** A small seeded random generator (mulberry32): the same seed always gives the same run of numbers. */
export const rng = (seed: number): Rng => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const pick = <T>(r: Rng, list: T[]): T => list[Math.floor(r() * list.length)];

const n = (v: number) => String(Math.round(v * 10) / 10);
const rect = (x: number, y: number, w: number, h: number, c: Role) => `<rect class="${c}" x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}"/>`;
const disc = (x: number, y: number, r: number, c: Role) => `<circle class="${c}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`;
const poly = (pts: [number, number][], c: Role) => `<polygon class="${c}" points="${pts.map(([x, y]) => `${n(x)} ${n(y)}`).join(' ')}"/>`;
const path = (d: string, c: Role) => `<path class="${c}" d="${d}"/>`;
/** Turn a drawing over: left to right (fx) and/or top to bottom (fy). */
const turn = (s: string, f: Frame, fx: boolean, fy: boolean) => fx || fy ? `<g transform="translate(${fx ? f.w : 0} ${fy ? f.h : 0}) scale(${fx ? -1 : 1} ${fy ? -1 : 1})">${s}</g>` : s;

// ---- 1. bands: horizontal bands, edge to edge, with one short bar ----
// Each band: [space above, thickness, role, width as % of the box (default all of it)]. All in % of the height.
type Band = [number, number, Role, number?];
const BANDS: Band[][] = [
  [[0, 32, 'a'], [5, 5, 'b'], [5, 6, 'c', 34], [12, 26, 'a']],
  [[8, 14, 'b'], [5, 36, 'a'], [5, 6, 'c', 28], [10, 16, 'a']],
  [[0, 34, 'a'], [5, 22, 'b'], [5, 12, 'a'], [5, 5, 'c']],
  [[12, 46, 'a'], [6, 6, 'c'], [6, 10, 'b'], [4, 10, 'a']],
];
const bands: Family = {
  name: 'bands',
  choose: (r) => ({ set: pick(r, BANDS), fx: r() < .5, fy: r() < .5 }),
  draw: (f, p) => {
    let y = 0, s = '';
    for (const [gap, h, role, wp] of p.set as Band[]) { y += gap; s += rect(0, y, wp ? (f.w * wp) / 100 : f.w, h, role); y += h; }
    return turn(s, f, p.fx, p.fy);
  },
};

// ---- 2. ribbons: diagonal bands at 45 degrees ----
// Each ribbon: [where it starts, how wide, role], as a share of the box's width plus its height.
type Ribbon = [number, number, Role];
const RIBBONS: Ribbon[][] = [
  [[.14, .24, 'a'], [.46, .05, 'c'], [.57, .17, 'b']],
  [[.08, .13, 'b'], [.27, .31, 'a'], [.67, .05, 'c']],
  [[.2, .07, 'c'], [.34, .27, 'a'], [.71, .13, 'b']],
];
const ribbons: Family = {
  name: 'ribbons',
  choose: (r) => ({ set: pick(r, RIBBONS), fx: r() < .5, fy: r() < .5 }),
  draw: (f, p) => {
    const span = f.w + f.h;
    let s = '';
    for (const [t, wd, role] of p.set as Ribbon[]) {
      const x = -f.h + t * span, w = wd * span;
      s += poly([[x, f.h], [x + w, f.h], [x + w + f.h, 0], [x + f.h, 0]], role);
    }
    return turn(s, f, p.fx, p.fy);
  },
};

// ---- 3. rings: bands of a circle growing from one corner ----
const RINGS = [[96, 66, 38], [88, 60, 32], [102, 74, 46], [84, 58, 34]];
const RING_ROLES: Role[][] = [['a', 'b', 'c'], ['a', 'g', 'c'], ['b', 'a', 'c']];
const rings: Family = {
  name: 'rings',
  choose: (r) => ({ corner: Math.floor(r() * 4), radii: pick(r, RINGS), roles: pick(r, RING_ROLES) }),
  draw: (f, p) => {
    const cx = p.corner & 1 ? f.w : 0, cy = p.corner & 2 ? f.h : 0;
    return (p.radii as number[]).map((rad, i) => disc(cx, cy, rad, p.roles[i])).join('');
  },
};

// ---- 4. frames: rectangles inside rectangles, leaning to one side ----
const LEAN: [number, number][] = [[.5, .8], [.5, .2], [.2, .5], [.8, .5], [.2, .8], [.8, .2], [.5, .5]];
const SCALES = [[1, .7, .34], [1, .76, .4], [1, .64, .28]];
const FRAME_ROLES: Role[][] = [['a', 'b', 'c'], ['a', 'g', 'c'], ['b', 'a', 'c']];
const frames: Family = {
  name: 'frames',
  choose: (r) => ({ lean: pick(r, LEAN), scales: pick(r, SCALES), roles: pick(r, FRAME_ROLES), m: pick(r, [9, 11, 13]) }),
  draw: (f, p) => {
    const ow = f.w - 2 * p.m, oh = f.h - 2 * p.m;
    return (p.scales as number[]).map((k, i) => {
      const w = ow * k, h = oh * k;
      return rect(p.m + (ow - w) * p.lean[0], p.m + (oh - h) * p.lean[1], w, h, p.roles[i]);
    }).join('');
  },
};

// ---- 5. stack: three equal sheets, each pushed a little down and across the one below, a thin red strip on the front one ----
const stack: Family = {
  name: 'stack',
  choose: (r) => ({ fx: r() < .5, fy: r() < .5, size: pick(r, [.5, .56, .6]), step: pick(r, [.09, .11, .13]), roles: pick(r, [['b', 'a', 'b'], ['a', 'b', 'a'], ['b', 'a', 'g']] as Role[][]) }),
  draw: (f, p) => {
    const w = f.w * p.size, h = f.h * p.size, dx = f.w * p.step, dy = f.h * p.step;
    const x0 = (f.w - (w + 2 * dx)) / 2, y0 = (f.h - (h + 2 * dy)) / 2;
    let s = '';
    for (let i = 0; i < 3; i++) s += rect(x0 + i * dx, y0 + i * dy, w, h, p.roles[i]);
    s += rect(x0 + 2 * dx, y0 + 2 * dy, 4.5, h, 'c');
    return turn(s, f, p.fx, p.fy);
  },
};

// ---- 6. fold: a big triangle and a small one on a diagonal, a stripe along the fold ----
const fold: Family = {
  name: 'fold',
  choose: (r) => ({ corner: Math.floor(r() * 4), big: pick(r, [.78, .86, .94]), small: pick(r, [.26, .32, .38]), stripe: pick(r, [.05, .07]) }),
  draw: (f, p) => {
    const { w, h } = f;
    // drawn for the bottom-right corner, then turned to the chosen corner
    const bw = w * p.big, bh = h * p.big, sw = w * p.small, sh = h * p.small;
    // the stripe lies along the long edge of the big triangle, on its outer side
    const len = Math.hypot(bw, bh), t = Math.min(w, h) * p.stripe, nx = (-bh / len) * t, ny = (-bw / len) * t;
    const s =
      poly([[w, h], [w - bw, h], [w, h - bh]], 'a') +
      poly([[w - bw, h], [w, h - bh], [w + nx, h - bh + ny], [w - bw + nx, h + ny]], 'c') +
      poly([[0, 0], [sw, 0], [0, sh]], 'b');
    return turn(s, f, !!(p.corner & 1), !!(p.corner & 2));
  },
};

// ---- 7. arches: arches inside arches, standing on the bottom edge ----
const ARCH_AT = [.5, .34, .66];
const ARCH_SCALES = [[1, .66, .34], [1, .72, .44], [1, .58, .3]];
const ARCH_ROLES: Role[][] = [['a', 'b', 'c'], ['a', 'g', 'c'], ['b', 'a', 'c']];
const arches: Family = {
  name: 'arches',
  choose: (r) => ({ at: pick(r, ARCH_AT), scales: pick(r, ARCH_SCALES), roles: pick(r, ARCH_ROLES), top: pick(r, [10, 14, 18]) }),
  draw: (f, p) => {
    const width = 66, cx = f.w * p.at, base = f.h;
    return (p.scales as number[]).map((k, i) => {
      const w = width * k, h = (f.h - p.top) * (0.4 + 0.6 * k), top = base - h, rad = w / 2;
      return path(`M${n(cx - rad)} ${n(base)}V${n(top + rad)}A${n(rad)} ${n(rad)} 0 0 1 ${n(cx + rad)} ${n(top + rad)}V${n(base)}Z`, p.roles[i]);
    }).join('');
  },
};

// ---- 8. blocks: a few rectangles cut by two lines, the biggest dark, the smallest red ----
const blocks: Family = {
  name: 'blocks',
  choose: (r) => ({ x: pick(r, [.34, .4, .6, .66]), y: pick(r, [.36, .44, .56, .64]), swap: r() < .5, line: pick(r, [2.5, 3.5]) }),
  draw: (f, p) => {
    const xs = f.w * p.x, ys = f.h * p.y, t = p.line / 2;
    const cells = [
      { x: 0, y: 0, w: xs - t, h: ys - t }, { x: xs + t, y: 0, w: f.w - xs - t, h: ys - t },
      { x: 0, y: ys + t, w: xs - t, h: f.h - ys - t }, { x: xs + t, y: ys + t, w: f.w - xs - t, h: f.h - ys - t },
    ];
    const order = cells.map((c, i) => ({ i, area: c.w * c.h })).sort((a, b) => b.area - a.area).map((c) => c.i);
    const role: Role[] = [];
    role[order[0]] = 'a'; role[order[3]] = 'c'; role[order[1]] = p.swap ? 'g' : 'b'; role[order[2]] = p.swap ? 'b' : 'g';
    return cells.map((c, i) => rect(c.x, c.y, c.w, c.h, role[i])).join('');
  },
};

// ---- 9. tiles: big quarter-circles on a grid of squares ----
// A tile's number says which corner its quarter-circle grows from: 0 top left, 1 top right, 2 bottom right, 3 bottom left.
const TILES = [
  [[0, 1, 0], [3, 2, 3]], // four corners
  [[2, 3, 2], [1, 0, 1]], // one round shape in the middle
  [[0, 2, 0], [2, 0, 2]], // waves
  [[1, 1, 1], [3, 3, 3]], // slide
  [[0, 0, 2], [3, 3, 1]], // turn
];
const tiles: Family = {
  name: 'tiles',
  choose: (r) => ({ set: pick(r, TILES), red: Math.floor(r() * 4), alt: Math.floor(r() * 4), fx: r() < .5 }),
  draw: (f, p) => {
    const size = f.h / 2, cols = Math.round(f.w / size);
    // a quarter of a disc, centred on the corner (cx, cy) of a tile and reaching into it
    const quarter = (cx: number, cy: number, x: number, y: number, rad: number, role: Role) => {
      const sx = cx === x ? 1 : -1, sy = cy === y ? 1 : -1;
      return path(`M${n(cx)} ${n(cy)}h${n(sx * rad)}A${n(rad)} ${n(rad)} 0 0 ${sx * sy === 1 ? 1 : 0} ${n(cx)} ${n(cy + sy * rad)}Z`, role);
    };
    let s = '';
    for (let row = 0; row < 2; row++) for (let col = 0; col < cols; col++) {
      const o = p.set[row][col % 3], i = row * 2 + (col % 2);
      const x = col * size, y = row * size, cx = o === 1 || o === 2 ? x + size : x, cy = o === 2 || o === 3 ? y + size : y;
      s += quarter(cx, cy, x, y, size, i === p.alt ? 'b' : 'a');
      if (i === p.red) s += quarter(cx, cy, x, y, size * 0.5, 'c');
    }
    return turn(s, f, p.fx, false);
  },
};

// ---- 10. halves: two fields, and a circle across the line that swaps them ----
const halves: Family = {
  name: 'halves',
  choose: (r) => ({ at: pick(r, [.46, .5, .54]), rad: pick(r, [.3, .34, .38]), cy: pick(r, [.4, .5, .6]), fx: r() < .5 }),
  draw: (f, p) => {
    const x = f.w * p.at, y = f.h * p.cy, rad = f.h * p.rad;
    let s = rect(0, 0, x, f.h, 'a');
    s += path(`M${n(x)} ${n(y - rad)}A${n(rad)} ${n(rad)} 0 0 0 ${n(x)} ${n(y + rad)}Z`, 'g');
    s += path(`M${n(x)} ${n(y - rad)}A${n(rad)} ${n(rad)} 0 0 1 ${n(x)} ${n(y + rad)}Z`, 'a');
    s += rect(0, y - 1.5, f.w, 3, 'c'); // a thin line across both fields and through the circle
    return turn(s, f, p.fx, false);
  },
};

// ---- 11. diamonds: squares turned on their corner, one inside another ----
const diamonds: Family = {
  name: 'diamonds',
  choose: (r) => ({ x: pick(r, [.5, .36, .64]), y: pick(r, [.5, .42, .58]), size: pick(r, [[64, 42, 22], [72, 48, 24], [58, 38, 18]]), roles: pick(r, [['a', 'b', 'c'], ['a', 'g', 'c'], ['b', 'a', 'c']] as Role[][]) }),
  draw: (f, p) => {
    const cx = f.w * p.x, cy = f.h * p.y;
    return (p.size as number[]).map((d, i) => poly([[cx, cy - d], [cx + d, cy], [cx, cy + d], [cx - d, cy]], p.roles[i])).join('');
  },
};

// ---- 12. corners: square brackets, one inside another, growing from a corner ----
const corners: Family = {
  name: 'corners',
  choose: (r) => ({ corner: Math.floor(r() * 4), arm: pick(r, [96, 88, 80]), step: pick(r, [18, 21, 24]), t: pick(r, [11, 13, 15]), roles: pick(r, [['a', 'b', 'c'], ['a', 'g', 'c'], ['b', 'a', 'c']] as Role[][]) }),
  draw: (f, p) => {
    // drawn for the top-left corner, then turned to the chosen corner. Each bracket sits inside the last and has shorter arms.
    const s = [0, 1, 2].map((i) => {
      const o = i * (p.t + 4), len = p.arm - i * p.step, t = p.t;
      return poly([[o, o], [o + len, o], [o + len, o + t], [o + t, o + t], [o + t, o + len], [o, o + len]], p.roles[i]);
    }).join('');
    return turn(s, f, !!(p.corner & 1), !!(p.corner & 2));
  },
};

export const FAMILIES: Family[] = [bands, ribbons, rings, frames, stack, fold, arches, blocks, tiles, halves, diamonds, corners];

/** The two drawings of a design for one story: wide (3:2) and square. Both use the same choices. */
export function drawCover(family: Family, seed: number): { w: string; s: string } {
  const choice = family.choose(rng(seed));
  return { w: family.draw({ w: 150, h: 100 }, choice), s: family.draw({ w: 100, h: 100 }, choice) };
}

/** Colourings (the colours themselves are in global.css). g is the ground, a the main colour, b the second, c the accent.
 *  Navy, red, white, light grey and mist (the site's cool light grey) only. */
export const RECIPES = ['n-wr', 'p-nr', 'w-nr', 'n-mw'] as const;
export type Recipe = typeof RECIPES[number];
/** Which kind of ground a recipe has, so neighbours can differ: n navy, p light grey, w white. */
export const GROUND: Record<Recipe, 'n' | 'p' | 'w'> = { 'n-wr': 'n', 'n-mw': 'n', 'p-nr': 'p', 'w-nr': 'w' };
