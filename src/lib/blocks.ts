// Split a story's rendered HTML into its top-level blocks (paragraphs, lists, asides),
// so a layout can place photographs, questions or a pull quote between them.
// Returns null when the story contains optimised images, which must render through <Content />.
const VOID = new Set(['img', 'br', 'hr', 'input', 'source', 'meta', 'link', 'wbr']);

export function topBlocks(html: string | undefined): string[] | null {
  if (!html || html.includes('__ASTRO_IMAGE_')) return null;
  const out: string[] = [];
  const re = /<(\/?)([a-zA-Z0-9]+)[^>]*?(\/?)>/g;
  let depth = 0, start = -1, m: RegExpExecArray | null;
  while ((m = re.exec(html))) {
    const [tag, close, name, selfClose] = m;
    if (VOID.has(name.toLowerCase()) || selfClose) { if (depth === 0) out.push(tag); continue; }
    if (!close) { if (depth === 0) start = m.index; depth++; }
    else { depth--; if (depth === 0 && start >= 0) { out.push(html.slice(start, m.index + tag.length)); start = -1; } }
  }
  return out.length ? out : null;
}

export const isParagraph = (b: string) => b.startsWith('<p');
