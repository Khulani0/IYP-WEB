// Simple line icons, drawn in currentColor so they follow the palette. Used by the social links, the install card and the end of a story.
// Draw them inside <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round">.
export const ICONS: Record<string, string> = {
  WhatsApp: '<path d="M4 20l1.3-3.9A8.5 8.5 0 1 1 8.6 19z"/><path d="M9 8.6c0 3.4 2.9 6.4 6.4 6.4l1-1.5-2-1-1 .9a5 5 0 0 1-2.8-2.8l.9-1-1-2z"/>',
  Facebook: '<path d="M14 21v-8h3l.5-3.5H14V7.6c0-1 .4-1.6 1.7-1.6h1.9V3a20 20 0 0 0-2.6-.2c-2.8 0-4.5 1.6-4.5 4.6v2.1H7.5V13h3v8"/>',
  Instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".6" fill="currentColor"/>',
  // The two buttons an iPhone or iPad shows when adding the app: Share (a box with an arrow leaving the top) and Add to Home Screen (a square with a plus).
  Share: '<path d="M12 14.5V3.5M8.3 7 12 3.3 15.7 7"/><path d="M8.5 9.5H7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2h-1.5"/>',
  AddToHome: '<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M12 8v8M8 12h8"/>',
};
