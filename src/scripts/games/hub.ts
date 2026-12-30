// On the games hub and the front page strip: a daily game that has not been finished today says "Today's puzzle is ready".
// It reads only this device's own saved state (each daily game keeps { today: { day, done } }). Nothing is sent anywhere.
import { dayKey, load } from './store';

const today = dayKey();
document.querySelectorAll<HTMLElement>('[data-game-status]').forEach((el) => {
  const store = el.getAttribute('data-game-status');
  if (!store) return;
  const s = load<{ today?: { day?: string; done?: boolean } }>(store, {});
  const done = s.today?.day === today && s.today?.done === true;
  el.textContent = done ? 'Played today. Back tomorrow' : 'Today’s puzzle is ready';
  el.classList.toggle('is-ready', !done);
  el.classList.toggle('is-done', done);
});
