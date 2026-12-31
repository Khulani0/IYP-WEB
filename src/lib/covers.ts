// Which cover art each story without a photograph gets. The drawing is in cover-art.ts; this file only decides who gets what.
//
// Stories are taken in publish order. Each gets a design that no earlier story has, so the stories on a page never look alike,
// until every design has been used; then the round starts again (with a different colouring and different details, because
// those come from the story's own slug and section). The colouring steps on if the last cover had the same kind of ground, so
// neighbours in a list differ in tone as well as in shape. A story keeps its look unless an earlier story gains a photograph.
import { allArticles } from './articles';
import { FAMILIES, GROUND, RECIPES, drawCover, hash, type Family, type Recipe } from './cover-art';

export interface CoverArt { family: string; recipe: Recipe; w: string; s: string }

const make = (family: Family, recipe: Recipe, seed: number): CoverArt => ({ family: family.name, recipe, ...drawCover(family, seed) });

let plan: Promise<Map<string, CoverArt>> | undefined;
async function build() {
  const all = await allArticles();
  const bare = all
    .filter((a) => !a.data.photo)
    .sort((x, y) => x.data.publishDate.valueOf() - y.data.publishDate.valueOf() || (x.id < y.id ? -1 : 1));
  const out = new Map<string, CoverArt>();
  let used: string[] = [], lastFamily = '', lastRecipe: Recipe | undefined;
  for (const a of bare) {
    const seed = hash(`${a.data.section}/${a.id}`);
    let free = FAMILIES.filter((f) => !used.includes(f.name));
    if (!free.length) { used = []; free = FAMILIES.filter((f) => f.name !== lastFamily); }
    const family = free[seed % free.length];
    used.push(family.name);
    lastFamily = family.name;
    let k = (seed >>> 7) % RECIPES.length, recipe = RECIPES[k];
    for (let i = 0; i < RECIPES.length && lastRecipe && GROUND[recipe] === GROUND[lastRecipe]; i++) recipe = RECIPES[(k + 1 + i) % RECIPES.length];
    lastRecipe = recipe;
    out.set(a.id, make(family, recipe, seed));
  }
  return out;
}

/** The cover art for one story. A story that is not in the list (a draft, a sample page) gets a design from its own slug. */
export async function coverArt(slug: string, section: string): Promise<CoverArt> {
  if (import.meta.env.DEV) plan = undefined;
  plan ??= build();
  const known = (await plan).get(slug);
  if (known) return known;
  const seed = hash(`${section}/${slug}`);
  return make(FAMILIES[seed % FAMILIES.length], RECIPES[(seed >>> 7) % RECIPES.length], seed);
}
