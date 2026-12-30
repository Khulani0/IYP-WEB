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

const NAMES = new Set(['pullquote', 'keypoints', 'callout', 'timeline', 'figure', 'example', 'tryit', 'watchout', 'keyidea']);
// Course boxes (src/content/course): :::example, :::tryit, :::watchout, :::keyidea. Every example is labelled
// "Made up for practice", because no example in the course is real news.
const COURSE_BOX = { example: 'Example', tryit: 'Try it', watchout: 'Watch out', keyidea: 'Key idea' };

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
      } else if (COURSE_BOX[node.name]) {
        node.data = { hName: 'aside', hProperties: { className: ['c-box', 'c-' + node.name] } };
        const head = [el('span', { className: ['c-box-t', 'cap'] }, [text(a.title ? `${COURSE_BOX[node.name]}: ${a.title}` : COURSE_BOX[node.name])])];
        if (node.name === 'example') head.push(el('span', { className: ['c-made', 'cap'] }, [text('Made up for practice')]));
        node.children = [el('p', { className: ['c-box-head'] }, head), ...node.children];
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
