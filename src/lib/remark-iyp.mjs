// Editor components for story Markdown. Syntax is documented in docs/EDITOR-REFERENCE.md.
//
//   :::pullquote{cite="Name"}            :::keypoints            :::callout{title="What is a lede?"}
//   Words copied from the story.          - First point           Short explanation.
//   :::                                   :::                     :::
//
//   :::timeline                            ::figure[Caption]{src="/photos/x.jpg" alt="..." credit="..." source="https://..." licence="CC BY-SA"}
//                                          ::figure[Caption]{src="/photos/x.jpg" alt="..." credit="..." imageSource="own" consent="yes"}
//   - **27 August 2026** What happened
//   :::
//
// The full photo rules are checked by scripts/check-content.mjs before the build.

import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// Course boxes and figures (src/content/course/m<N>/*.md). Rules and examples: docs/course-engine.md.
//   :::keyidea  :::example{source="" url="" date=""}  :::practice  :::editor  :::watchout  :::tryit
//   :::field{title=""}  :::legal  ::fig{name="" alt="" caption=""}
// A real example without source, url and date stops the build. A figure whose drawing is not in src/course-art yet shows a marked placeholder.

const NAMES = new Set(['pullquote', 'keypoints', 'callout', 'timeline', 'figure', 'keyidea', 'example', 'practice', 'editor', 'watchout', 'tryit', 'field', 'legal', 'fig']);
const ART = join(process.cwd(), 'src/course-art');
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const longDate = (iso) => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso); return m ? `${Number(m[3])} ${MONTHS[Number(m[2]) - 1]} ${m[1]}` : iso; };
const esc = (x) => String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const plain = (n) => (n.children || []).map((c) => c.value ?? plain(c)).join('');

// Small label above each box. The emoji is only a signpost: it is hidden from screen readers.
const BOXES = {
  keyidea: { icon: '\u{1F4A1}', label: 'Key idea' },
  example: { icon: '\u{1F4C4}', label: 'Real example' },
  practice: { icon: '\u270F\uFE0F', label: 'Made up for practice' },
  editor: { icon: '', label: 'Editor\u2019s note' },
  watchout: { icon: '\u26A0\uFE0F', label: 'Watch out' },
  tryit: { icon: '\u270D\uFE0F', label: 'Try it' },
  field: { icon: '\u{1F9ED}', label: 'Field reporting: how professionals do it' },
  legal: { icon: '\u2696\uFE0F', label: 'The law' },
};
const FIELD_LINE = 'How professional reporters work. Not something to do for IYP.';
const LEGAL_LINE = 'IYP is not a law firm and this is not legal advice.';

// Kit the editor: src/course-art/kit-<mood>.svg if it exists, otherwise this small face.
const KIT = '<svg viewBox="0 0 48 48" aria-hidden="true" focusable="false"><circle cx="24" cy="24" r="22" fill="#0e2240"/><circle cx="24" cy="26" r="14" fill="#ffd9b8"/><path d="M9 24c0-9 6-15 15-15s15 6 15 15c-4-5-9-6-15-6s-11 1-15 6z" fill="#0e2240"/><circle cx="18" cy="26" r="5" fill="none" stroke="#0e2240" stroke-width="2"/><circle cx="30" cy="26" r="5" fill="none" stroke="#0e2240" stroke-width="2"/><path d="M23 26h2" stroke="#0e2240" stroke-width="2"/><circle cx="18" cy="26" r="1.6" fill="#0e2240"/><circle cx="30" cy="26" r="1.6" fill="#0e2240"/><path d="M19 34c3 3 7 3 10 0" fill="none" stroke="#0e2240" stroke-width="2" stroke-linecap="round"/></svg>';
function kitSvg(mood) {
  const f = join(ART, `kit-${/^[a-z0-9-]+$/.test(mood || '') ? mood : 'neutral'}.svg`);
  return existsSync(f) ? prepSvg(readFileSync(f, 'utf8'), 'kit') : KIT;
}

// Inline a drawing from src/course-art: ids are prefixed (two figures on one page cannot clash), size attributes dropped,
// and the drawing hidden from assistive technology because the wrapper carries the description.
function prepSvg(raw, name) {
  let s = raw.replace(/<\?xml[^>]*\?>/g, '').replace(/<!DOCTYPE[^>]*>/gi, '').replace(/<!--[\s\S]*?-->/g, '').replace(/<script[\s\S]*?<\/script>/gi, '').trim();
  for (const id of new Set([...s.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))) {
    const nid = `f-${name}-${id}`;
    s = s.split(`id="${id}"`).join(`id="${nid}"`).split(`url(#${id})`).join(`url(#${nid})`).split(`href="#${id}"`).join(`href="#${nid}"`);
  }
  return s.replace(/<svg\b([^>]*)>/, (m, a) => `<svg${a.replace(/\s(width|height|aria-hidden|focusable|role)="[^"]*"/g, '')} aria-hidden="true" focusable="false">`);
}

const text = (value) => ({ type: 'text', value });
export const sourceName = (url) => {
  const h = new URL(url).hostname.replace(/^www\./, '');
  return h.includes('wikimedia') || h.includes('wikipedia') ? 'Wikimedia Commons' : h.includes('unsplash') ? 'Unsplash' : h.includes('pexels') ? 'Pexels' : h.includes('pixabay') ? 'Pixabay' : h;
};
const el = (tag, props, children = []) => ({ type: 'paragraph', data: { hName: tag, hProperties: props }, children });
const block = (tag, props, children = []) => ({ type: 'blockquote', data: { hName: tag, hProperties: props }, children });

function visit(node, parent, fn) {
  fn(node, parent);
  if (node.children) for (const c of [...node.children]) visit(c, node, fn);
}

export default function remarkIyp() {
  return (tree, file) => {
    visit(tree, null, (node, parent) => {
      if (!['containerDirective', 'leafDirective', 'textDirective'].includes(node.type)) return;
      const a = node.attributes || {};
      // Anything that only looks like a directive (for example "word:word") goes back to plain text.
      if (!NAMES.has(node.name)) {
        const i = parent.children.indexOf(node);
        const back = node.type === 'textDirective' ? [text(':' + node.name), ...(node.children || [])] : [text(':'.repeat(node.type === 'leafDirective' ? 2 : 3) + node.name)];
        parent.children.splice(i, 1, ...back);
        return;
      }
      if (node.name === 'pullquote') {
        node.data = { hName: 'figure', hProperties: { className: ['pq'] } };
        node.children = [block('blockquote', {}, node.children), ...(a.cite ? [el('figcaption', { className: ['cap', 'credit'] }, [text(a.cite)])] : [])];
      } else if (node.name === 'keypoints') {
        node.data = { hName: 'aside', hProperties: { className: ['keypoints'], 'aria-label': 'Key points' } };
        node.children = [el('p', { className: ['cap', 'kicker'] }, [text(a.title || 'Key points')]), ...node.children];
      } else if (node.name === 'callout') {
        node.data = { hName: 'aside', hProperties: { className: ['callout'] } };
        node.children = [...(a.title ? [el('p', { className: ['callout-t'] }, [text(a.title)])] : []), ...node.children];
      } else if (BOXES[node.name]) {
        const box = BOXES[node.name];
        const name = node.name;
        const where = file?.path ? file.path.replace(process.cwd() + '/', '') : 'a course lesson';
        const kids = node.children || [];
        const head = [];
        if (name === 'editor') head.push({ type: 'html', value: `<span class="c-kit">${kitSvg(a.mood)}</span>` });
        else if (box.icon) head.push(el('span', { className: ['c-ico'], 'aria-hidden': 'true' }, [text(box.icon)]));
        head.push(el('span', { className: ['c-box-t'] }, [text(box.label)]));
        const after = [];
        let before = [];
        if (name === 'example') {
          if (!a.source || !a.url || !a.date) throw new Error(`${where}: a real :::example needs source="", url="" and date="". Use :::practice for made-up material.`);
          let ok = false; try { ok = /^https?:$/.test(new URL(a.url).protocol); } catch { /* not a link */ }
          if (!ok) throw new Error(`${where}: the :::example url "${a.url}" is not a web address.`);
          const link = { type: 'link', url: a.url, data: { hProperties: { target: '_blank', rel: 'noopener noreferrer' } }, children: [text(a.source), { type: 'html', value: '<span class="sr"> (opens in a new tab)</span>' }] };
          after.push(el('p', { className: ['c-src'] }, [text('Source: '), link, text('. Checked '), { type: 'html', value: `<time datetime="${esc(a.date)}">${esc(longDate(a.date))}</time>` }, text('.')]));
        }
        if (name === 'field') {
          if (a.title) before.push(el('p', { className: ['c-field-t'] }, [{ type: 'strong', children: [text(a.title)] }]));
          const said = kids.some((k) => plain(k).includes('Not something to do for IYP'));
          before.push(el('p', { className: ['c-field-line'] }, [text(FIELD_LINE)]));
          if (said) node.children = kids.filter((k) => !plain(k).includes('Not something to do for IYP'));
        }
        if (name === 'legal') after.push(el('p', { className: ['c-legal-line'] }, [text(LEGAL_LINE)]));
        node.data = { hName: 'div', hProperties: { className: ['c-box', 'c-' + name], role: 'note' } };
        node.children = [el('p', { className: ['c-box-head'] }, head), ...before, ...(node.children || []), ...after];
      } else if (node.name === 'fig') {
        const nm = String(a.name || '');
        const alt = String(a.alt || '');
        const file = join(ART, nm + '.svg');
        const cap = a.caption ? `<figcaption>${esc(a.caption)}</figcaption>` : '';
        const art = /^[a-z0-9-]+$/.test(nm) && existsSync(file)
          ? `<div class="c-fig-art" role="img" aria-label="${esc(alt)}">${prepSvg(readFileSync(file, 'utf8'), nm)}</div>`
          : `<div class="c-fig-art c-fig-todo" role="img" aria-label="${esc('Picture to come. ' + alt)}"><span class="c-fig-todo-t">Picture to come</span><span class="c-fig-todo-alt">${esc(alt)}</span></div>`;
        node.type = 'html';
        node.value = `<figure class="c-fig" data-fig="${esc(nm)}">${art}${cap}</figure>`;
        delete node.children; delete node.data;
      } else if (node.name === 'timeline') {
        node.data = { hName: 'div', hProperties: { className: ['timeline'] } };
      } else if (node.name === 'figure') {
        // Becomes a marker that src/lib/flow.ts turns into the same figure block editors add from the CMS,
        // so every photo gets the right shapes and credit. The rules are checked by scripts/check-content.mjs.
        const caption = (node.children || []).map((c) => c.value || '').join('');
        const size = a.size || (a.wide !== undefined ? 'wide' : 'inline');
        node.type = 'containerDirective';
        node.data = { hName: 'div', hProperties: { className: ['iyp-fig'], dataB: JSON.stringify({ ...a, size, caption: caption || undefined }) } };
        node.children = [];
      }
    });
  };
}
