// Sharing a result. The text holds only squares and a link to /games/, never the answer. Three ways out, none of them
// sends anything by itself: the phone's own share sheet, a plain WhatsApp link (wa.me, opened by the player's tap), or copy.
/** The games page on the address the player is on now (iyp-web.pages.dev today, the real domain later), never a fixed domain. */
export const gamesUrl = () => location.origin + '/games/';

export const whatsappUrl = (text: string) => 'https://wa.me/?text=' + encodeURIComponent(text);

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
/** "2026-12-31" becomes "31 Dec 2026". */
export function prettyDay(key: string): string {
  const [y, m, d] = key.split('-').map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

export async function shareText(text: string): Promise<'shared' | 'whatsapp' | 'cancelled'> {
  const nav = navigator as Navigator & { share?: (d: { text: string }) => Promise<void> };
  if (typeof nav.share === 'function') {
    try { await nav.share({ text }); return 'shared'; }
    catch (e) { if ((e as Error)?.name === 'AbortError') return 'cancelled'; /* fall through to WhatsApp */ }
  }
  window.open(whatsappUrl(text), '_blank', 'noopener');
  return 'whatsapp';
}

export async function copyText(text: string): Promise<boolean> {
  try { await navigator.clipboard.writeText(text); return true; } catch { /* try the old way */ }
  try {
    const ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    const ok = document.execCommand('copy'); ta.remove(); return ok;
  } catch { return false; }
}

/** Builds the Share / WhatsApp / Copy row and wires it up. `say` shows a short polite message. */
export function shareRow(getText: () => string, say: (m: string) => void): HTMLElement {
  const row = document.createElement('div');
  row.className = 'g-share';
  row.innerHTML =
    '<button type="button" class="btn-red cap" data-act="share">Share</button>' +
    '<a class="btn-line cap" data-act="wa" target="_blank" rel="noopener">WhatsApp</a>' +
    '<button type="button" class="btn-line cap" data-act="copy">Copy result</button>';
  const wa = row.querySelector<HTMLAnchorElement>('[data-act=wa]')!;
  wa.href = whatsappUrl(getText());
  row.addEventListener('click', async (e) => {
    const b = (e.target as HTMLElement).closest('[data-act]') as HTMLElement | null;
    if (!b) return;
    const text = getText();
    wa.href = whatsappUrl(text);
    if (b.dataset.act === 'share') { const r = await shareText(text); if (r === 'shared') say('Shared.'); }
    if (b.dataset.act === 'copy') say((await copyText(text)) ? 'Result copied. Paste it anywhere.' : 'Could not copy. Select the result and copy it by hand.');
  });
  return row;
}
