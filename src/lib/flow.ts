// The story flow: turns a story's rendered text into a list of items that every layout renders.
//  - Rhythm: the first paragraph becomes a larger "lede" (with an optional drop cap), the closing italic
//    contact line becomes a quiet "coda", and long runs of paragraphs get an ornament break.
//  - Blocks: the editor's blocks (pull quotes, figures, fact boxes...) are placed after the paragraph they chose.
//  - Auto pull quote: the "pullquote" field is dropped in part-way through, if the layout wants it.
//  - Parts: layouts that need sections (chapters, cards, timeline stops, screens) split the flow into parts.
import { topBlocks } from './blocks';
import { toPic } from './photos';

export type Item =
  | { kind: 'html'; html: string; p?: number; h?: { level: number; id?: string; text: string } }
  | { kind: 'block'; b: any }
  | { kind: 'orn' };

export interface FlowOptions {
  autoPull?: boolean;      // drop the pullquote field into the text
  pullStyle?: 'classic' | 'big' | 'side';
  ornaments?: boolean;     // ornament breaks in long runs of paragraphs
  every?: number;          // paragraphs between ornament breaks
  lede?: boolean;          // larger first paragraph
}

const decode = (s: string) => s.replace(/&quot;|&#x22;|&#34;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const text = (html: string) => decode(html.replace(/<[^>]+>/g, '')).trim();
/** Compare words only: lower case, straight quotes, no punctuation, single spaces. */
export const norm = (s: string) => s.toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, '"').replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim();

export function buildFlow(a: any, opts: FlowOptions = {}) {
  const d = a.data;
  const { autoPull = false, pullStyle = 'classic', ornaments = d.ornaments !== false, every = 5, lede = true } = opts;
  const tops = topBlocks(a.rendered?.html ?? '') ?? [];
  let p = 0;
  let items: Item[] = tops.map((html) => {
    if (/^<div class="iyp-fig"/.test(html)) {
      const raw = html.match(/data-b="([^"]*)"/)?.[1];
      const b = raw ? JSON.parse(decode(raw)) : {};
      return { kind: 'block', b: { type: 'figure', ...b, pic: toPic(b) } } as Item;
    }
    const h = html.match(/^<h([2-4])(?:[^>]*\bid="([^"]*)")?[^>]*>([\s\S]*)<\/h\1>$/);
    if (h) return { kind: 'html', html, h: { level: +h[1], id: h[2], text: text(h[3]) } } as Item;
    if (html.startsWith('<p')) return { kind: 'html', html, p: ++p } as Item;
    return { kind: 'html', html } as Item;
  });
  const paras = p;

  // Rhythm: lede and coda.
  const first = items.find((x) => x.kind === 'html' && x.p === 1) as any;
  if (first && lede) first.html = first.html.replace(/^<p/, `<p class="lede${d.dropCap !== false ? ' dropcap' : ''}"`);
  // A dated update note ("Update, December 2026: ...") is a plain note, never the coda or contact line.
  const isUpdate = (x: any) => /^<p><em>Update, [A-Z][a-z]+ \d{4}:/.test(x.html.trim());
  for (const x of items as any[]) if (x.kind === 'html' && x.p && isUpdate(x)) x.html = x.html.replace(/^<p>/, '<p class="update-note">');
  const last = [...items].reverse().find((x: any) => x.kind === 'html' && x.p && !/^<p class="update-note"/.test(x.html)) as any;
  if (last && last.p > 1 && /^<p><em>[\s\S]*<\/em><\/p>$/.test(last.html.trim())) last.html = last.html.replace(/^<p>/, '<p class="coda">');

  // Editor blocks, after the paragraph they chose.
  const placed = new Map<number | 'end', any[]>();
  for (const b of d.blocks ?? []) {
    const k = b.after === undefined || b.after > paras ? 'end' : b.after;
    placed.set(k, [...(placed.get(k) ?? []), b]);
  }
  const withBlocks: Item[] = [...(placed.get(0) ?? []).map((b) => ({ kind: 'block', b }) as Item)];
  for (const it of items) {
    withBlocks.push(it);
    if (it.kind === 'html' && it.p) for (const b of placed.get(it.p) ?? []) withBlocks.push({ kind: 'block', b });
  }
  for (const b of placed.get('end') ?? []) withBlocks.push({ kind: 'block', b });
  items = withBlocks;

  // Auto pull quote from the "pullquote" field, part-way through, unless the editor already placed it.
  const hasPull = (d.blocks ?? []).some((b: any) => b.type === 'pullquote' && b.text === d.pullquote);
  if (autoPull && d.pullquote && !hasPull && paras >= 3) {
    const target = Math.max(2, Math.round(paras * 0.45));
    let i = items.findIndex((x) => x.kind === 'html' && x.p === target);
    // Never next to a heading or another block.
    while (i >= 0 && i < items.length - 1 && (items[i + 1].kind !== 'html' || (items[i + 1] as any).h)) i++;
    if (i >= 0) items.splice(i + 1, 0, { kind: 'block', b: { type: 'pullquote', text: d.pullquote, style: pullStyle, auto: true } });
  }

  // Ornament breaks in long runs of plain paragraphs (only when the story has no subheads).
  const hasHeads = items.some((x) => x.kind === 'html' && x.h);
  if (ornaments && !hasHeads) {
    const out: Item[] = [];
    let run = 0;
    items.forEach((x, i) => {
      out.push(x);
      if (x.kind === 'html' && x.p && !/class="coda"/.test(x.html)) run++; else run = 0;
      const rest = items.slice(i + 1).filter((y) => y.kind === 'html' && y.p).length;
      const next = items[i + 1];
      if (run >= every && rest >= 3 && next && next.kind === 'html' && !next.h) { out.push({ kind: 'orn' }); run = 0; }
    });
    items = out;
  }
  return { items, paras };
}

export interface Part { title: string; id: string; items: Item[] }

/** Split a flow into intro, parts and outro, using the "parts" field, or else the story's own subheads. */
export function splitParts(items: Item[], d: any, opts: { level?: number } = {}) {
  const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const clean = items.filter((x) => x.kind !== 'orn');
  const intro: Item[] = [], outro: Item[] = [], parts: Part[] = [];
  if (d.parts?.length) {
    // Each part starts at the paragraph that begins with its "start" words (checked for a unique match by scripts/check-content.mjs).
    const paras = clean.filter((x) => x.kind === 'html' && x.p) as any[];
    const find = (words: string, what: string) => {
      const hits = paras.filter((x) => norm(text(x.html)).startsWith(norm(words)));
      if (hits.length !== 1) throw new Error(`${what} "${words}" ${hits.length ? `matches ${hits.length} paragraphs; add more words` : 'is not the start of any paragraph'} in "${d.title}".`);
      return hits[0].p as number;
    };
    const starts = d.parts.map((x: any) => ({ ...x, p: find(x.start, `Part "${x.title}" start`) })).sort((x: any, y: any) => x.p - y.p);
    const end = d.resume ? find(d.resume, 'Resume') : Infinity;
    let cur: Part | null = null;
    for (const it of clean) {
      const p = it.kind === 'html' ? it.p : undefined;
      const done = (p ?? 0) >= end || (!p && outro.length > 0);
      const s = p && !done ? starts.find((x: any) => x.p === p) : undefined;
      if (s) { cur = { title: s.title, id: slug(s.title), items: [] }; parts.push(cur); }
      if (done) outro.push(it); else if (cur) cur.items.push(it); else intro.push(it);
    }
    return { intro, parts, outro };
  }
  const level = opts.level ?? 2;
  let cur: Part | null = null;
  for (const it of clean) {
    if (it.kind === 'html' && it.h && it.h.level === level) { cur = { title: it.h.text, id: it.h.id ?? slug(it.h.text), items: [] }; parts.push(cur); continue; }
    if (cur) cur.items.push(it); else intro.push(it);
  }
  return { intro, parts, outro };
}

/** Plain text of the paragraphs, for checks. */
export const plain = text;

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
/** Q&A: put each question (copied word for word from the story) before the paragraph that answers it. */
export function insertQuestions(items: Item[], qa: { q: string; before: number }[]): Item[] {
  const out: Item[] = [];
  for (const it of items) {
    const q = it.kind === 'html' && it.p ? qa.find((x) => x.before === it.p) : undefined;
    if (q) out.push({ kind: 'html', html: `<h2 class="q"><span aria-hidden="true">Q</span>${esc(q.q)}</h2>`, h: { level: 2, text: q.q } });
    out.push(it);
  }
  return out;
}
