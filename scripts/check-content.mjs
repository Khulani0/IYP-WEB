// Safeguard and photo check, run before every build (npm run build). It reads every story and stops
// the build, with a plain-English list of what to fix, when a photo breaks a rule:
//   - the photo file is missing, is not a JPG, PNG or WebP, is under 1600 pixels wide, or is not landscape
//   - alt text, photographer, or (for IYP's own photos) the consent tick is missing
//   - a free licensed photo has no source web address or no allowed licence
//   - a gallery has fewer than 2 or more than 12 photos
//   - a date (publish, updated, original) is missing or not in a format the website can read (src/lib/dates.mjs)
// The same rules apply to the cover photo, every gallery photo and every ::figure photo inside a story.
//
//   node scripts/check-content.mjs            check, and stop the build on any problem
//   node scripts/check-content.mjs --report   after the build: print the "Stories without a photograph" warning
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join, basename } from 'node:path';
import yaml from 'js-yaml';
import sharp from 'sharp';
import { readDate, checkDateText } from '../src/lib/dates.mjs';

const DIR = 'src/content/articles';
const PHOTOS = 'photos';
const MIN_WIDTH = 1600;
const LICENCES = ['CC0', 'CC BY', 'CC BY-SA', 'Public domain', 'Pexels licence', 'Unsplash licence', 'Pixabay licence'];
const FOCUS = ['centre', 'top', 'bottom', 'left', 'right'];
const norm = (t) => String(t).toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, '"').replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim();

const stories = readdirSync(DIR).filter((f) => f.endsWith('.md')).map((f) => {
  const text = readFileSync(join(DIR, f), 'utf8');
  const m = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  // raw: the same front matter with dates left exactly as typed, for the date check.
  return { f, data: m ? yaml.load(m[1]) ?? {} : {}, raw: m ? yaml.load(m[1], { schema: yaml.CORE_SCHEMA }) ?? {} : {}, body: m ? m[2] : text, bodyStart: m ? m[1].split('\n').length + 3 : 1 };
});

if (process.argv.includes('--report')) {
  const live = stories.filter((s) => s.data.draft === false && readDate(s.data.publishDate) <= new Date());
  const without = live.filter((s) => !s.data.cover);
  if (without.length) {
    console.warn(`\nWarning (the website was still built): ${without.length} of ${live.length} published stories have no photograph and use a designed cover.`);
    console.warn('Stories without a photograph:');
    for (const s of without) console.warn(`  - ${s.data.title}  (${s.f})`);
    console.warn('To add one: open the story in Pages CMS, upload a landscape JPG at least 1600 pixels wide in "Cover photo", and fill in the photo fields.\n');
  } else console.log('Every published story has a photograph.');
  process.exit(0);
}

const problems = [];
const say = (story, where, what) => problems.push(`"${story.data.title ?? story.f}" (${story.f}), ${where}: ${what}`);

async function checkPhoto(story, where, p) {
  if (!p.src) return;
  const name = basename(String(p.src));
  const file = join(PHOTOS, name);
  if (!existsSync(file)) return say(story, where, `the photo file "${p.src}" is not in the photos folder. Upload it again in Pages CMS.`);
  if (!/\.(jpe?g|png|webp)$/i.test(name)) say(story, where, 'the photo must be a JPG file (PNG and WebP also work).');
  try {
    const meta = await sharp(file).metadata();
    // Phones save some photos sideways with a note to turn them; count the size the reader will see.
    const turned = (meta.orientation ?? 1) >= 5;
    const w = turned ? meta.height : meta.width;
    const h = turned ? meta.width : meta.height;
    if (w < MIN_WIDTH) say(story, where, `the photo is ${w} pixels wide. It must be at least ${MIN_WIDTH} pixels wide. Use the original photo from the camera or phone, not a copy from WhatsApp or a screenshot.`);
    if (w <= h) say(story, where, `the photo is ${h > w ? 'portrait (taller than it is wide)' : 'square'}. Use a landscape photo: wider than it is tall. Turn the phone sideways when you take it.`);
  } catch {
    say(story, where, `the file "${name}" could not be read as a photo. Upload a JPG.`);
  }
  if (!p.alt || String(p.alt).trim().length < 10) say(story, where, 'describe what is in the photo for blind readers (alt text, at least one short sentence).');
  if (!p.credit || !String(p.credit).trim()) say(story, where, "fill in the photographer's name.");
  if (p.focus && !FOCUS.includes(p.focus)) say(story, where, `focus must be one of: ${FOCUS.join(', ')}.`);
  const source = p.imageSource ?? 'own';
  if (source === 'own') {
    if (p.consent !== true) say(story, where, where.includes('story text')
      ? 'this is an IYP photo, so add consent="yes" once everyone identifiable in it, or their parent or guardian, agreed. If they did not agree, do not use the photo.'
      : 'this is an IYP photo, so tick "Everyone identifiable in this photo, or their parent or guardian, agreed". If they did not agree, do not use the photo.');
  } else if (source === 'licensed') {
    if (!p.source || !/^https:\/\//.test(String(p.source))) say(story, where, 'add the full web address of the page the photo came from, starting with https://');
    if (!LICENCES.includes(p.licence)) say(story, where, `choose the licence: ${LICENCES.join(', ')}. Never use a Creative Commons licence with NC or ND.`);
  } else say(story, where, 'choose where the photo comes from: "IYP own photo" or "Free licensed photo".');
}

const DATES = { publishDate: 'publish date', updatedDate: 'updated date', originalPublishDate: 'original date on the old website' };
for (const s of stories) {
  const d = s.data;
  for (const [k, label] of Object.entries(DATES)) {
    const v = s.raw[k];
    if (v === undefined || v === null || String(v).trim() === '') { if (k === 'publishDate') say(s, label, 'it is empty. Every story needs a publish date.'); continue; }
    const why = checkDateText(v);
    if (why) say(s, label, why);
  }
  await checkPhoto(s, 'cover photo', { src: d.cover, alt: d.coverAlt, focus: d.coverFocus, imageSource: d.coverImageSource, credit: d.coverCredit, consent: d.coverConsent, source: d.coverSource, licence: d.coverLicence });
  const g = Array.isArray(d.gallery) ? d.gallery : [];
  if (g.length === 1 || g.length > 12) say(s, 'gallery', `it has ${g.length} photo${g.length === 1 ? '' : 's'}. A gallery needs between 2 and 12 photos.`);
  for (const [i, p] of g.entries()) await checkPhoto(s, `gallery photo ${i + 1}`, p);
  // Photos inside the story text: ::figure[Caption]{src="/photos/x.jpg" alt="..." credit="..." ...}
  const lines = s.body.split('\n');
  for (const [i, line] of lines.entries()) {
    if (!/^\s*::figure\b/.test(line)) continue;
    const a = Object.fromEntries([...line.matchAll(/(\w+)="([^"]*)"/g)].map((m) => [m[1], m[2].trim()]));
    const where = `photo in the story text, line ${s.bodyStart + i}`;
    if (!a.src) { say(s, where, 'the photo has no src="/photos/file-name.jpg".'); continue; }
    await checkPhoto(s, where, { ...a, consent: a.consent === 'yes' });
  }
  // Blocks placed by the editor.
  const flat = s.body.replace(/\s+/g, ' ');
  const paras = s.body.split(/\n\s*\n/).map((x) => x.trim()).filter((x) => x && !/^(#|:::|::)/.test(x)).length;
  for (const [i, b] of (Array.isArray(d.blocks) ? d.blocks : []).entries()) {
    const where = `block ${i + 1} (${b.type})`;
    if (b.after !== undefined && b.after > paras) say(s, where, `"after paragraph" is ${b.after}, but the story has ${paras} paragraphs. Use a smaller number, or leave it empty to put the block at the end.`);
    if (b.type === 'pullquote' && b.text && !flat.includes(String(b.text).replace(/\s+/g, ' ').trim())) say(s, where, 'the pull quote must be copied word for word from the story. Copy and paste the sentence from the text.');
    if (b.type === 'figure') await checkPhoto(s, where, b);
    if (b.type === 'gallery') {
      const ph = Array.isArray(b.photos) ? b.photos : [];
      if (ph.length < 2 || ph.length > 12) say(s, where, `a gallery needs between 2 and 12 photos. It has ${ph.length}.`);
      for (const [j, x] of ph.entries()) await checkPhoto(s, `${where}, photo ${j + 1}`, x);
    }
    if (b.type === 'quote' && b.portrait?.src) {
      if (b.adult !== true) say(s, where, 'a portrait can only be shown for a person aged 18 or older. Tick "This person is 18 or older", or remove the portrait. Never show a portrait of a learner under 18.');
      await checkPhoto(s, `${where}, portrait`, b.portrait);
    }
    if (b.type === 'numbers') for (const n of b.items ?? []) if (!n.source || String(n.source).trim().length < 2) say(s, where, `the number "${n.value}" needs its source. Never publish a number without one.`);
  }
  for (const f of Array.isArray(d.figures) ? d.figures : []) if (!f.source || String(f.source).trim().length < 2) say(s, 'big numbers', `the number "${f.value}" needs its source. Never publish a number without one.`);
  // Parts start at an anchor: the first words of a paragraph, copied from the story. Each must match exactly one paragraph.
  const plainParas = s.body.split(/\n\s*\n/).map((x) => x.trim()).filter((x) => x && !/^(#|:::|::)/.test(x))
    .map((x) => norm(x.replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[*_`]/g, '')));
  const anchor = (words, what) => {
    if (!words || norm(String(words)).split(' ').length < 3) return say(s, 'parts', `${what} needs at least three words: copy the first six words of the paragraph from the story.`);
    const hits = plainParas.filter((x) => x.startsWith(norm(String(words)))).length;
    if (hits === 0) say(s, 'parts', `${what}: no paragraph starts with "${words}". Copy the first six words of the paragraph exactly as they are in the story.`);
    if (hits > 1) say(s, 'parts', `${what}: "${words}" is the start of ${hits} paragraphs. Add a few more words so it matches only one.`);
  };
  for (const pt of Array.isArray(d.parts) ? d.parts : []) anchor(pt.start, `Part "${pt.title}"`);
  if (d.resume) anchor(d.resume, 'Back to normal text from');
  if (d.cta?.url && !/^(https:\/\/|mailto:|\/)/.test(String(d.cta.url ?? ''))) say(s, 'call to action', 'the button link must start with https://, mailto: or / (a page on this site).');

  if (d.authorType === 'learner' && d.draft === false && d.parentConsent !== true)
    say(s, 'publishing', 'this learner story cannot be published yet. Tick "A parent or guardian agreed to this story being published", or keep it as a draft.');
}

if (problems.length) {
  console.error(`\nThe website was not built. Please fix ${problems.length === 1 ? 'this' : `these ${problems.length} things`} in Pages CMS, then save again:\n`);
  for (const p of problems) console.error('  - ' + p);
  console.error('\nPhoto rules: one landscape JPG, at least 1600 pixels wide, no text on it, with alt text and the photographer.\nIYP photos need the consent tick. Free licensed photos need the source web address and the licence.\nDates: type them like 2026-11-26, 2026-11-26T10:00 or 2026-11-26T10:00:00+02:00.\n');
  process.exit(1);
}
console.log(`Content check passed: ${stories.length} stories, every photo meets the rules.`);
