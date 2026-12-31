// The offline page: lists what is saved on this device by reading the browser's own saved copies (see public/sw.js).
// Nothing is sent anywhere. Titles are read from the top of each saved page.

const PAGES = 'iyp-pages-v1', COURSE = 'iyp-course-v2', IMAGES = 'iyp-images-v1';
const root = document.querySelector<HTMLElement>('[data-offline]');
if (root) run(root);

const decode = (s: string) => { const t = document.createElement('textarea'); t.innerHTML = s; return t.value; };

// The headline is in og:title near the top of the page, so only the first few kilobytes are read.
async function titleOf(res: Response): Promise<string> {
  const reader = res.body?.getReader();
  if (!reader) return '';
  const dec = new TextDecoder();
  let text = '';
  try {
    while (text.length < 16000) {
      const { done, value } = await reader.read();
      if (done) break;
      text += dec.decode(value, { stream: true });
      const m = text.match(/<meta property="og:title" content="([^"]*)"/) || text.match(/<title>([^<]*)<\/title>/);
      if (m) return decode(m[1]).replace(/\s*\|\s*Independent Youth Press$/, '').trim();
    }
  } finally { reader.cancel().catch(() => {}); }
  return '';
}

async function run(root: HTMLElement) {
  const $ = <T extends HTMLElement>(sel: string) => root.querySelector<T>(sel)!;
  const group = (name: string) => $<HTMLElement>(`[data-group="${name}"]`);
  $<HTMLButtonElement>('[data-retry]').addEventListener('click', () => location.reload());
  addEventListener('online', () => { $('[data-online]').textContent = 'You are back online. Press Try again.'; });
  if (navigator.onLine) $('[data-online]').textContent = '';

  async function list() {
    const stories: [string, string][] = [], others: [string, string][] = [];
    let course = 0;
    if ('caches' in window) {
      if (await caches.has(COURSE)) course = (await (await caches.open(COURSE)).keys()).length;
      if (await caches.has(PAGES)) {
        const cache = await caches.open(PAGES);
        for (const req of (await cache.keys()).reverse()) {            // newest first
          const res = await cache.match(req);
          if (!res) continue;
          const path = new URL(req.url).pathname;
          const title = (await titleOf(res)) || path;
          (path.startsWith('/articles/') ? stories : others).push([path, title]);
        }
      }
    }
    const fill = (name: string, items: [string, string][]) => {
      const g = group(name), ul = g.querySelector('ul')!;
      ul.replaceChildren(...items.map(([href, text]) => { const li = document.createElement('li'), a = document.createElement('a'); a.href = href; a.textContent = text; li.append(a); return li; }));
      g.hidden = items.length === 0;
    };
    fill('stories', stories);
    fill('pages', others);
    group('course').hidden = course === 0;
    if (course) $('[data-course-text]').textContent = `${course} ${course === 1 ? 'page of the course is' : 'pages of the course are'} saved here, with the glossary and the Practice Pack. Your progress and notes are saved on this device too.`;
    const any = stories.length + others.length + course > 0;
    $('[data-none]').hidden = any;
    $('[data-forget-wrap]').hidden = !any;
  }

  $<HTMLButtonElement>('[data-forget]').addEventListener('click', async () => {
    if ('caches' in window) await Promise.all([PAGES, COURSE, IMAGES].map((n) => caches.delete(n)));
    await list();
    $('[data-forget-status]').textContent = 'Removed. Pages are saved again as you open them. Your course progress and notes were not touched.';
  });
  await list();
}
