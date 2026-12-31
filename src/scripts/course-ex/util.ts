// Small helpers: build elements, icons, shuffle. No libraries.

type Kid = Node | string | null | false | undefined;
export interface Attrs { [k: string]: any; on?: Record<string, (e: any) => void> }

export function h<K extends keyof HTMLElementTagNameMap>(tag: K, attrs?: Attrs | null, ...kids: Kid[]): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag);
  if (attrs) {
    for (const [k, v] of Object.entries(attrs)) {
      if (v === null || v === undefined || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k === 'text') el.textContent = v;
      else if (k === 'on') for (const [ev, fn] of Object.entries(v as Record<string, any>)) el.addEventListener(ev, fn);
      else el.setAttribute(k, v === true ? '' : String(v));
    }
  }
  add(el, kids);
  return el;
}
export function add(el: Element, kids: Kid[]) {
  for (const k of kids) if (k !== null && k !== false && k !== undefined) el.append(k as any);
}
export const sr = (t: string) => h('span', { class: 'xe-sr', text: t });

const NS = 'http://www.w3.org/2000/svg';
const ICONS: Record<string, string> = {
  tick: '<path d="M3 8.6l3.2 3.2L13 4.8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>',
  cross: '<path d="M4 4l8 8M12 4l-8 8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
  flag: '<path d="M4.5 14.5V2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M5 2.6h8l-2.2 3.2L13 9H5z" fill="currentColor"/>',
  up: '<path d="M3 10.5l5-5 5 5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>',
  down: '<path d="M3 5.5l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>',
  pencil: '<path d="M2.5 13.5l.8-3.2L10.8 2.8a1.4 1.4 0 012 0l.4.4a1.4 1.4 0 010 2L5.7 12.7z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M9.5 4.2l2.3 2.3" stroke="currentColor" stroke-width="1.7"/>',
  info: '<circle cx="8" cy="8" r="6.2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8 7.2v4M8 4.6v.1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
};
export function icon(name: keyof typeof ICONS | string, cls = ''): SVGSVGElement {
  const s = document.createElementNS(NS, 'svg');
  s.setAttribute('viewBox', '0 0 16 16');
  s.setAttribute('aria-hidden', 'true');
  s.setAttribute('focusable', 'false');
  s.setAttribute('class', 'xe-ic' + (cls ? ' ' + cls : ''));
  s.innerHTML = ICONS[name] || '';
  return s;
}

/** Fisher-Yates. If `notSame` is given, reshuffle until the order differs from the original (when there are 2 or more items). */
export function shuffle<T>(a: T[], notSame = false): T[] {
  const orig = a.slice();
  let out = a.slice();
  for (let tries = 0; tries < 20; tries++) {
    out = orig.slice();
    for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; }
    if (!notSame || out.length < 2 || out.some((v, i) => v !== orig[i])) break;
  }
  return out;
}

export const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;
export const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;
export const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
