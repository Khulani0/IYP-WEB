// The certificate. She types her name; it is checked, kept on this device (state.cert) and drawn on the page. "Download as PDF" is the
// browser's own print window (Save as PDF); "Download as image" draws the same layout on a canvas on this device and saves a PNG.
// The name is never sent anywhere. The date is the day she first passed the final exam, in Africa/Johannesburg time.
import { getState, update } from './course-store';
import { examPassed } from './course-core';

const root = document.querySelector<HTMLElement>('[data-cert-root]');

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
/** "30 December 2026": the day in South Africa at the given moment. */
export function zaDate(ms: number): string {
  let d = 0, m = 0, y = 0;
  try {
    const parts = new Intl.DateTimeFormat('en-ZA', { timeZone: 'Africa/Johannesburg', day: 'numeric', month: 'numeric', year: 'numeric' }).formatToParts(new Date(ms));
    d = Number(parts.find((p) => p.type === 'day')?.value); m = Number(parts.find((p) => p.type === 'month')?.value); y = Number(parts.find((p) => p.type === 'year')?.value);
  } catch { /* no time zone data */ }
  if (!d || !m || !y) { const t = new Date(ms + 2 * 3600 * 1000); d = t.getUTCDate(); m = t.getUTCMonth() + 1; y = t.getUTCFullYear(); } // South Africa is UTC+2 all year
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

/** Letters, spaces, hyphens and apostrophes; first name and surname; at most 60 characters. Returns the cleaned name or an error. */
export function checkName(raw: string): { ok: true; name: string } | { ok: false; error: string } {
  const name = raw.replace(/\s+/g, ' ').trim();
  if (!name) return { ok: false, error: 'Type your first name and your surname.' };
  if (name.length > 60) return { ok: false, error: 'Use 60 characters or fewer.' };
  if (!/^[\p{L}\p{M}][\p{L}\p{M}'\u2019 -]*$/u.test(name)) return { ok: false, error: 'Use letters, spaces, hyphens and apostrophes only.' };
  const words = name.split(' ').filter((w) => /[\p{L}]/u.test(w));
  if (words.length < 2) return { ok: false, error: 'Type your first name and your surname, with a space between them.' };
  if (/(^|[ ])[-'\u2019]|[-'\u2019]($|[ ])/.test(name)) return { ok: false, error: 'A hyphen or apostrophe must sit inside a name, between letters.' };
  return { ok: true, name };
}

// ---------- the layout, in millimetres on an A4 landscape sheet (297 by 210) ----------
const W = 297, H = 210, CX = W / 2;
const NAVY = '#0e2240', GREY = '#4f5563', RED = '#c2092a';
const SERIF = `'Source Serif 4', 'Source Serif 4 Fallback', Georgia, serif`;
const SANS = `'Schibsted Grotesk', 'Schibsted Grotesk Fallback', Arial, sans-serif`;
type Fam = 'serif' | 'sans';
interface Line { text: string; y: number; size: number; weight: number; fam: Fam; color: string }
interface Rect { x: number; y: number; w: number; h: number; fill?: string; stroke?: string; sw?: number }
interface Layout { rects: Rect[]; lines: Line[]; logo: { x: number; y: number; w: number; h: number }; band: { x: number; y: number; w: number; h: number; colours: string[] } }

const FAM = { serif: SERIF, sans: SANS };
let mctx: CanvasRenderingContext2D | null = null;
const measure = (text: string, size: number, weight: number, fam: Fam) => {
  mctx ??= document.createElement('canvas').getContext('2d')!;
  mctx.font = `${weight} 100px ${FAM[fam]}`;
  return (mctx.measureText(text).width / 100) * size;
};
function wrap(text: string, size: number, weight: number, fam: Fam, maxW: number): string[] {
  const out: string[] = []; let cur = '';
  for (const w of text.split(' ')) {
    const next = cur ? `${cur} ${w}` : w;
    if (cur && measure(next, size, weight, fam) > maxW) { out.push(cur); cur = w; } else cur = next;
  }
  if (cur) out.push(cur);
  // Keep the same number of lines but make them even, so a single word never sits alone on the last line.
  if (out.length > 1) {
    let lo = 0, hi = maxW;
    while (hi - lo > 0.5) { const mid = (lo + hi) / 2; if (wrapN(text, size, weight, fam, mid) <= out.length) hi = mid; else lo = mid; }
    return wrapLines(text, size, weight, fam, hi);
  }
  return out;
}
const wrapLines = (text: string, size: number, weight: number, fam: Fam, maxW: number): string[] => {
  const out: string[] = []; let cur = '';
  for (const w of text.split(' ')) { const next = cur ? `${cur} ${w}` : w; if (cur && measure(next, size, weight, fam) > maxW) { out.push(cur); cur = w; } else cur = next; }
  if (cur) out.push(cur);
  return out;
};
const wrapN = (text: string, size: number, weight: number, fam: Fam, maxW: number) => wrapLines(text, size, weight, fam, maxW).length;
function fit(text: string, size: number, min: number, weight: number, fam: Fam, maxW: number): number {
  let s = size;
  while (s > min && measure(text, s, weight, fam) > maxW) s -= 0.25;
  return s;
}

export function layout(name: string, date: string, colours: string[]): Layout {
  const lines: Line[] = [];
  lines.push({ text: 'Certificate of Completion', y: 63, size: 15, weight: 650, fam: 'serif', color: NAVY });
  const ns = fit(name, 17, 9, 600, 'serif', 232);
  lines.push({ text: name, y: 100, size: ns, weight: 600, fam: 'serif', color: NAVY });
  const did = wrap('has completed Journalism Foundations: research and write a real article', 7.2, 500, 'serif', 205);
  did.forEach((t, i) => lines.push({ text: t, y: 120 + i * 9, size: 7.2, weight: 500, fam: 'serif', color: NAVY }));
  const hours = wrap('About 6 hours of self-paced study, eight module tests, a final exam and a capstone article', 4.4, 500, 'sans', 236);
  hours.forEach((t, i) => lines.push({ text: t, y: 143.5 + i * 6, size: 4.4, weight: 500, fam: 'sans', color: GREY }));
  lines.push({ text: 'Date of completion', y: 153, size: 3.2, weight: 600, fam: 'sans', color: GREY });
  lines.push({ text: date, y: 160.5, size: 6.4, weight: 600, fam: 'serif', color: NAVY });
  const disc = wrap('This certificate records completion of a free online course. It is not an accredited qualification.', 3.5, 500, 'sans', 236);
  disc.forEach((t, i) => lines.push({ text: t, y: 181 + i * 5, size: 3.5, weight: 500, fam: 'sans', color: GREY }));
  const rects: Rect[] = [
    { x: 8, y: 8, w: W - 16, h: H - 16, stroke: NAVY, sw: 1.2 },
    { x: 12.5, y: 12.5, w: W - 25, h: H - 25, stroke: NAVY, sw: 0.35 },
    { x: CX - 11, y: 74, w: 22, h: 1.4, fill: RED },
    { x: CX - 90, y: 109.5, w: 180, h: 0.35, fill: NAVY },
  ];
  const bw = 120;
  return { rects, lines, logo: { x: CX - 69, y: 24, w: 138, h: 138 * (1962 / 19376) }, band: { x: CX - bw / 2, y: 168, w: bw, h: 1.6, colours } };
}

// ---------- on the page ----------
function drawDom(box: HTMLElement, L: Layout) {
  box.replaceChildren();
  const pc = (v: number, of: number) => `${(v / of) * 100}%`;
  const cq = (mm: number) => `${(mm / W) * 100}cqw`;
  for (const r of L.rects) {
    const d = document.createElement('div'); d.className = 'cert-r'; d.setAttribute('aria-hidden', 'true');
    d.style.cssText = `left:${pc(r.x, W)};top:${pc(r.y, H)};width:${pc(r.w, W)};height:${pc(r.h, H)};` + (r.fill ? `background:${r.fill};` : '') + (r.stroke ? `border:${cq(r.sw!)} solid ${r.stroke};` : '');
    box.append(d);
  }
  const bandW = L.band.w / L.band.colours.length;
  L.band.colours.forEach((c, i) => {
    const d = document.createElement('div'); d.className = 'cert-r'; d.setAttribute('aria-hidden', 'true');
    d.style.cssText = `left:${pc(L.band.x + i * bandW, W)};top:${pc(L.band.y, H)};width:${pc(bandW, W)};height:${pc(L.band.h, H)};background:${c};`;
    box.append(d);
  });
  const img = document.createElement('img');
  img.className = 'cert-logo'; img.src = '/brand/iyp-wordmark.svg'; img.alt = 'Independent Youth Press';
  img.style.cssText = `left:${pc(L.logo.x, W)};top:${pc(L.logo.y, H)};width:${pc(L.logo.w, W)};height:${pc(L.logo.h, H)};`;
  box.append(img);
  const text = document.createElement('div');
  text.style.cssText = 'position:absolute;inset:0';
  L.lines.forEach((l, i) => {
    const d = document.createElement('p');
    d.className = `cert-t ${l.fam}`;
    d.style.cssText = `top:${pc(l.y, H)};font-size:${cq(l.size)};font-weight:${l.weight};color:${l.color};`;
    d.textContent = l.text;
    text.append(d);
    if (i < L.lines.length - 1) text.append(' ');
  });
  box.append(text);
}

// ---------- as an image ----------
async function drawPng(L: Layout): Promise<Blob> {
  const PX = 3508, S = PX / W;
  const cv = document.createElement('canvas'); cv.width = PX; cv.height = Math.round(H * S);
  const g = cv.getContext('2d')!;
  g.fillStyle = '#fff'; g.fillRect(0, 0, cv.width, cv.height);
  for (const r of L.rects) {
    if (r.fill) { g.fillStyle = r.fill; g.fillRect(r.x * S, r.y * S, r.w * S, r.h * S); }
    if (r.stroke) { g.strokeStyle = r.stroke; g.lineWidth = r.sw! * S; const o = (r.sw! * S) / 2; g.strokeRect(r.x * S + o, r.y * S + o, r.w * S - o * 2, r.h * S - o * 2); }
  }
  const bandW = L.band.w / L.band.colours.length;
  L.band.colours.forEach((c, i) => { g.fillStyle = c; g.fillRect((L.band.x + i * bandW) * S, L.band.y * S, bandW * S + 1, L.band.h * S); });
  // The logo is fetched from this site and drawn from a data address, so the canvas stays clean and Firefox gets a size for it.
  const svg = (await (await fetch('/brand/iyp-wordmark.svg', { cache: 'force-cache' })).text()).replace('<svg ', `<svg width="${Math.round(L.logo.w * S)}" height="${Math.round(L.logo.h * S)}" `);
  const im = new Image();
  await new Promise<void>((ok, bad) => { im.onload = () => ok(); im.onerror = () => bad(new Error('logo')); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); });
  g.drawImage(im, L.logo.x * S, L.logo.y * S, L.logo.w * S, L.logo.h * S);
  g.textAlign = 'center'; g.textBaseline = 'middle';
  for (const l of L.lines) { g.font = `${l.weight} ${l.size * S}px ${FAM[l.fam]}`; g.fillStyle = l.color; g.fillText(l.text, (W / 2) * S, l.y * S); }
  return new Promise((ok, bad) => cv.toBlob((b) => (b ? ok(b) : bad(new Error('png'))), 'image/png'));
}

async function fonts() {
  try {
    await Promise.all([document.fonts.load(`650 20px ${SERIF}`, 'Certificate of Completion'), document.fonts.load(`600 20px ${SERIF}`, 'Nomvula Thandi \u00c9\u00e9'), document.fonts.load(`500 20px ${SERIF}`, 'has completed'), document.fonts.load(`500 20px ${SANS}`, 'About 6 hours'), document.fonts.load(`600 20px ${SANS}`, 'Date')]);
    await document.fonts.ready;
  } catch { /* the fallback fonts are used */ }
}

function init(root: HTMLElement) {
  const nameBox = root.querySelector<HTMLElement>('[data-name-box]')!;
  const show = root.querySelector<HTMLElement>('[data-show]')!;
  const form = root.querySelector<HTMLFormElement>('[data-name-form]')!;
  const input = form.querySelector<HTMLInputElement>('input')!;
  const err = root.querySelector<HTMLElement>('[data-name-err]')!;
  const cert = root.querySelector<HTMLElement>('[data-cert]')!;
  const say = root.querySelector<HTMLElement>('[data-say]')!;
  const colours = (root.dataset.colours || '').split(',').filter(Boolean);
  let current: Layout | null = null;

  const when = () => { const t = getState().tests['final']; return zaDate(t?.passedAt ?? Date.now()); };
  async function render(name: string) {
    nameBox.hidden = true; show.hidden = false; // the empty sheet already has its size, so nothing jumps when it is drawn
    await fonts();
    current = layout(name, when(), colours);
    drawDom(cert, current);
  }

  const saved = getState().cert?.name;
  if (examPassed(getState()) || !saved) { /* name box shows first */ }
  if (saved && checkName(saved).ok) { input.value = saved; void render(saved); }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const r = checkName(input.value);
    if (!r.ok) { err.textContent = r.error; input.setAttribute('aria-invalid', 'true'); input.focus(); return; }
    err.textContent = ''; input.removeAttribute('aria-invalid'); input.value = r.name;
    update((s) => { s.cert = { name: r.name }; });
    document.dispatchEvent(new Event('course:changed'));
    await render(r.name);
    root.querySelector<HTMLElement>('[data-pdf]')?.focus();
  });
  input.addEventListener('input', () => { if (err.textContent) { err.textContent = ''; input.removeAttribute('aria-invalid'); } });

  root.querySelector('[data-change]')!.addEventListener('click', () => { show.hidden = true; nameBox.hidden = false; input.focus(); });
  root.querySelector('[data-pdf]')!.addEventListener('click', () => {
    const old = document.title;
    document.title = `Journalism Foundations certificate`;
    const back = () => { document.title = old; window.removeEventListener('afterprint', back); };
    window.addEventListener('afterprint', back);
    window.print();
  });
  root.querySelector('[data-png]')!.addEventListener('click', async () => {
    if (!current) return;
    say.textContent = 'Making your image. This takes a moment.';
    try {
      const blob = await drawPng(current);
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a'); a.href = url; a.download = 'IYP-certificate-of-completion.png';
      document.body.append(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      say.textContent = 'Your image has been saved to your downloads.';
    } catch { say.textContent = 'Your browser could not make the image. Use Download as PDF instead.'; }
  });
}
if (root) init(root);
