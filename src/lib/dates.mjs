// Dates typed by the editor in Pages CMS as plain text. Used by src/content.config.ts and scripts/check-content.mjs.
// Accepted:
//   2026-11-26                  a day (midnight, South African time)
//   2026-11-26T10:00            a day and time, South African time (+02:00)
//   2026-11-26T10:00:00+02:00   full date and time with its offset (Z also works)
// An empty value means "not set".
export const DATE_HELP = 'Type it like 2026-11-26, 2026-11-26T10:00 or 2026-11-26T10:00:00+02:00.';

const DAY = /^(\d{4})-(\d{2})-(\d{2})$/;
const LOCAL = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/;
const FULL = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2})(?:\.\d+)?)?(Z|[+-]\d{2}:\d{2})$/;

function real(y, mo, d, h = '00', mi = '00', s = '00') {
  const t = new Date(Date.UTC(+y, +mo - 1, +d, +h, +mi, +s));
  return t.getUTCFullYear() === +y && t.getUTCMonth() === +mo - 1 && t.getUTCDate() === +d && +h < 24 && +mi < 60 && +s < 60;
}

/**
 * Reads one date value. Returns undefined for an empty value, a Date for a good one, or throws an Error
 * with a plain-words message for a bad one.
 * Note: the front matter reader turns unquoted 2026-11-26 into midnight UTC. That is read back as
 * midnight South African time, so a bare day always means that day in South Africa.
 */
export function readDate(v) {
  if (v === undefined || v === null) return undefined;
  if (v instanceof Date) {
    if (isNaN(v.getTime())) throw new Error(`This is not a real date. ${DATE_HELP}`);
    const midnightUtc = v.getUTCHours() === 0 && v.getUTCMinutes() === 0 && v.getUTCSeconds() === 0 && v.getUTCMilliseconds() === 0;
    return midnightUtc ? new Date(v.getTime() - 2 * 3600e3) : v;
  }
  const s = String(v).trim();
  if (s === '') return undefined;
  let m;
  if ((m = s.match(DAY)) && real(m[1], m[2], m[3])) return new Date(`${s}T00:00:00+02:00`);
  if ((m = s.match(LOCAL)) && real(m[1], m[2], m[3], m[4], m[5])) return new Date(`${s}:00+02:00`);
  if ((m = s.match(FULL)) && real(m[1], m[2], m[3], m[4], m[5], m[6])) return new Date(s);
  throw new Error(`"${s}" is not a date the website can read. ${DATE_HELP}`);
}

/** The same check on the text exactly as typed in the story file (used before the build). */
export function checkDateText(s) {
  const t = String(s).trim().replace(/^(['"])(.*)\1$/, '$2');
  if (t === '') return '';
  const m = t.match(DAY) || t.match(LOCAL) || t.match(FULL);
  if (!m || !real(m[1], m[2], m[3], m[4], m[5], m[6])) return `"${t}" is not a date the website can read. ${DATE_HELP}`;
  return '';
}
