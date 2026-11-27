// Editor components for story Markdown. Syntax is documented in docs/EDITOR-GUIDE.md.
//
//   :::pullquote{cite="Name"}            :::keypoints            :::callout{title="What is a lede?"}
//   Words copied from the story.          - First point           Short explanation.
//   :::                                   :::                     :::
//
//   :::timeline                            ::figure[Caption]{src="../../../photos/x.jpg" alt="..." credit="..." source="https://..." licence="CC BY-SA 4.0"}
//   - **27 August 2026** What happened
//   :::
//
// The build stops if a figure is missing alt text, photographer, source address or licence.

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
        const missing = ['src', 'alt', 'credit', 'source', 'licence'].filter((k) => !a[k] || !String(a[k]).trim());
        if (missing.length) throw new Error(`Figure in ${file.path || 'a story'} is missing: ${missing.join(', ')}. Every photo needs alt text, photographer, source web address and licence.`);
        const caption = (node.children || []).map((c) => c.value || '').join('');
        node.type = 'containerDirective';
        node.data = { hName: 'figure', hProperties: { className: ['fig', a.wide !== undefined ? 'fig--wide' : 'fig--text'] } };
        node.children = [
          { type: 'paragraph', children: [{ type: 'image', url: a.src, alt: a.alt }] },
          el('figcaption', {}, [
            ...(caption ? [text(caption + ' ')] : []),
            { type: 'emphasis', data: { hName: 'span', hProperties: { className: ['photo-credit'] } }, children: [text(`Photo: ${a.credit} / `), { type: 'link', url: a.source, children: [text(sourceName(a.source))] }, text(`, ${a.licence}`)] },
          ]),
        ];
      }
    });
  };
}
