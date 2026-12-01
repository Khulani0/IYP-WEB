// Photos: the editor uploads one landscape photo in Pages CMS. It is stored in /photos and the
// story file holds its public path, for example "/photos/library.jpg". This file turns that path into
// the real image, and describes the shapes the site cuts from it. Rules are checked before the build
// by scripts/check-content.mjs.
import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('/photos/*.{jpg,jpeg,JPG,JPEG,png,webp}', { eager: true });

export function photoFile(path: string): ImageMetadata {
  const name = path.split('/').pop() ?? '';
  const hit = files['/photos/' + name];
  if (!hit) throw new Error(`The photo "${path}" is not in the photos folder. Upload it again in Pages CMS, or remove it from the story.`);
  return hit.default;
}

export const FOCUS = ['centre', 'top', 'bottom', 'left', 'right'] as const;
export type Focus = (typeof FOCUS)[number];
/** CSS object-position for each focus choice, used when a frame is cropped again by the browser. */
export const FOCUS_CSS: Record<Focus, string> = { centre: '50% 50%', top: '50% 18%', bottom: '50% 82%', left: '18% 50%', right: '82% 50%' };

export const LICENCES = ['CC0', 'CC BY', 'CC BY-SA', 'Public domain', 'Pexels licence', 'Unsplash licence', 'Pixabay licence'] as const;
/** Licence pages for the photo sites' own licences. Used when the editor leaves the licence web address empty. */
export const LICENCE_URLS: Record<string, string> = {
  'Pexels licence': 'https://www.pexels.com/license/',
  'Unsplash licence': 'https://unsplash.com/license',
  'Pixabay licence': 'https://pixabay.com/service/license-summary/',
};

/** Every shape the site makes from one upload: width divided by height. */
export const SHAPES = { hero: 16 / 9, card: 3 / 2, tall: 4 / 5, banner: 21 / 9, square: 1, social: 1200 / 630 } as const;
export type Shape = keyof typeof SHAPES;

/** One photo, ready to show: the image, its words and its credit. */
export interface Pic {
  src: ImageMetadata;
  alt: string;
  focus: Focus;
  own: boolean;            // IYP's own photograph (true) or a free licensed photograph (false)
  credit: string;          // photographer
  source?: string;         // licensed only: the page the photo came from
  licence?: string;        // licensed only, for example "CC BY-SA 4.0"
  licenceUrl?: string;
  caption?: string;
}

/** "CC BY-SA" plus the version from the licence link, if there is one: "CC BY-SA 4.0". */
export function licenceLabel(licence?: string, url?: string) {
  if (!licence) return '';
  const v = url?.match(/\/(\d\.\d)\b/)?.[1];
  return v && /^CC BY/.test(licence) && !/\d\.\d/.test(licence) ? `${licence} ${v}` : licence;
}

type Raw = { src?: string; alt?: string; focus?: Focus; imageSource?: 'own' | 'licensed'; credit?: string; source?: string; licence?: string; licenceUrl?: string; caption?: string };
export function toPic(r: Raw): Pic | undefined {
  if (!r.src) return undefined;
  return {
    src: photoFile(r.src), alt: r.alt ?? '', focus: r.focus ?? 'centre', own: r.imageSource === 'own', credit: r.credit ?? '',
    source: r.source, licence: licenceLabel(r.licence, r.licenceUrl), licenceUrl: r.licenceUrl ?? LICENCE_URLS[r.licence ?? ''], caption: r.caption,
  };
}
