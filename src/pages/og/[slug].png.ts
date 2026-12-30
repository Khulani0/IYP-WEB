// Share image for every story: 1200 x 630 PNG, made at build time. With a photo, the photo fills the card under a navy
// band; without one, a navy card. Headline, section and the IYP nameplate are always set on it.
// Fonts are bundled files (src/og-fonts), drawn as shapes by satori, so no system fonts are needed (works on Cloudflare Pages).
import type { APIRoute } from 'astro';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import sharp from 'sharp';
import { allArticles } from '../../lib/articles';
import { sectionBySlug } from '../../data/site';

export async function getStaticPaths() {
  return (await allArticles()).map((a) => ({ params: { slug: a.id }, props: { a } }));
}

const root = process.cwd();
const font = (f: string) => readFileSync(join(root, 'src/og-fonts', f));
// Static Latin cuts of the two site fonts: Source Serif 4 Bold (optical size 48) for the headline, Schibsted Grotesk SemiBold for labels.
// The serif file is renamed "IYP Serif" inside, as the font licence requires; the name below is only the label satori uses.
const fonts = [
  { name: 'Source Serif 4', data: font('IYPSerif-Bold.ttf'), weight: 700 as const, style: 'normal' as const },
  { name: 'Schibsted Grotesk', data: font('SchibstedGrotesk-SemiBold.ttf'), weight: 600 as const, style: 'normal' as const },
];
const mark = 'data:image/svg+xml;base64,' + readFileSync(join(root, 'public/brand/iyp-wordmark-paper.svg')).toString('base64');
const POS: Record<string, string> = { centre: 'centre', top: 'top', bottom: 'bottom', left: 'left', right: 'right' };

const h = (type: string, style: Record<string, any>, children?: any) => ({ type, props: { style, children } });

export const GET: APIRoute = async ({ props }) => {
  const a = (props as any).a;
  const d = a.data;
  let bg: string | undefined;
  if (d.photo) {
    const file = join(root, 'photos', String(d.cover).split('/').pop()!);
    const buf = await sharp(file).rotate().resize(1200, 630, { fit: 'cover', position: POS[d.photo.focus] }).jpeg({ quality: 80 }).toBuffer();
    bg = 'data:image/jpeg;base64,' + buf.toString('base64');
  }
  const title: string = d.title;
  const size = title.length > 80 ? 54 : title.length > 55 ? 62 : 72;
  const tree = h('div', { width: 1200, height: 630, display: 'flex', position: 'relative', backgroundColor: '#0e2240', color: '#ffffff' }, [
    bg ? { type: 'img', props: { src: bg, width: 1200, height: 630, style: { position: 'absolute', left: 0, top: 0 } } } : null,
    // navy band: at least 85% navy behind the words
    h('div', { position: 'absolute', left: 0, right: 0, bottom: 0, top: bg ? 170 : 0, display: 'flex',
      ...(bg ? { backgroundImage: 'linear-gradient(0deg, #0e2240 0%, #0e2240f0 62%, #0e224000 100%)' } : {}) }),
    h('div', { position: 'absolute', left: 64, right: 64, bottom: 56, top: 56, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }, [
      h('div', { display: 'flex', alignItems: 'center', fontFamily: 'Schibsted Grotesk', fontWeight: 600, fontSize: 26, letterSpacing: 0.5, color: '#ffffff', marginBottom: 22 }, [
        h('div', { display: 'flex', backgroundColor: '#c2092a', padding: '7px 12px' }, sectionBySlug(d.section).name),
      ]),
      h('div', { display: 'flex', fontFamily: 'Source Serif 4', fontWeight: 700, fontSize: size, lineHeight: 1.06, letterSpacing: -1 }, title),
      h('div', { display: 'flex', marginTop: 34, paddingTop: 22, borderTop: '1px solid #ffffff55', alignItems: 'center', justifyContent: 'space-between' }, [
        { type: 'img', props: { src: mark, width: 420, height: 42 } },
        h('div', { display: 'flex', fontFamily: 'Schibsted Grotesk', fontWeight: 600, fontSize: 22, letterSpacing: 0.5, color: '#b9c2d3' }, 'independentyouthpress.org.za'),
      ]),
    ]),
  ].filter(Boolean));
  const svg = await satori(tree as any, { width: 1200, height: 630, fonts });
  const png = new Resvg(svg, { fitTo: { mode: 'width', value: 1200 }, font: { loadSystemFonts: false } }).render().asPng();
  return new Response(png, { headers: { 'Content-Type': 'image/png' } });
};
