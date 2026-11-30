// Editor components for story Markdown. Syntax is documented in docs/EDITOR-GUIDE.md.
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
import { dirname, relative, resolve, basename } from 'node:path';

const NAMES = new Set(['pullquote', 'keypoints', 'callout', 'timeline', 'figure']);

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
      } else if (node.name === 'timeline') {
        node.data = { hName: 'div', hProperties: { className: ['timeline'] } };
      } else if (node.name === 'figure') {
        const own = a.imageSource === 'own';
        const missing = ['src', 'alt', 'credit', ...(own ? [] : ['source', 'licence'])].filter((k) => !a[k] || !String(a[k]).trim());
        if (missing.length) throw new Error(`Photo in ${file.path || 'a story'} is missing: ${missing.join(', ')}.`);
        if (own && a.consent !== 'yes') throw new Error(`IYP photo in ${file.path || 'a story'} needs consent="yes": everyone identifiable in it, or their parent or guardian, agreed.`);
        // The CMS writes "/photos/name.jpg". Point Astro at the real file so it is optimised.
        let src = a.src;
        if (src.startsWith('/photos/') && file.path) src = relative(dirname(file.path), resolve(file.cwd || process.cwd(), 'photos', basename(src))).split('\\').join('/');
        const caption = (node.children || []).map((c) => c.value || '').join('');
        const licUrl = a.licenceUrl;
        node.type = 'containerDirective';
        node.data = { hName: 'figure', hProperties: { className: ['fig', a.wide !== undefined ? 'fig--wide' : 'fig--text'] } };
        const credit = own
          ? [text(`Photo: ${a.credit} for Independent Youth Press`)]
          : [text(`Photo: ${a.credit} / `), { type: 'link', url: a.source, children: [text(sourceName(a.source))] }, text(', '), licUrl ? { type: 'link', url: licUrl, children: [text(a.licence)] } : text(a.licence)];
        node.children = [
          { type: 'paragraph', children: [{ type: 'image', url: src, alt: a.alt }] },
          el('figcaption', {}, [
            ...(caption ? [...(own ? [] : [{ type: 'emphasis', data: { hName: 'span', hProperties: { className: ['cap'] } }, children: [text('Illustration')] }, text(' ')]), text(caption + ' ')] : []),
            { type: 'emphasis', data: { hName: 'span', hProperties: { className: ['photo-credit'] } }, children: credit },
          ]),
        ];
      }
    });
  };
}
