// Moving to a new address: the old address sends the entries in the link, and this page takes them once.
// Entries live only in the browser, so without this a new address would open empty.

const KEYS = ['msapp.v5', 'msapp.v7.backup'];
let moved = false;
/** True right after entries arrived from the old address, so the app can say so once. */
export const justMoved = () => moved;

function decode(s) {
  const b = atob(s.replace(/-/g, '+').replace(/_/g, '/'));
  const bytes = Uint8Array.from(b, c => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}
/** A browser where the app has already been used keeps its own entries. */
function usedHere() {
  try {
    const s = JSON.parse(localStorage.getItem(KEYS[0]) || 'null');
    return !!s && (!!s.onboarded || !!(s.v7 && s.v7.onboarded) || (s.entries || []).length > 0);
  } catch (e) {
    return false;
  }
}
/** Reads "#move=…" from the link. Must run before the stored state is loaded. */
export function takeMoved() {
  const m = /^#move=([A-Za-z0-9_-]+)$/.exec(location.hash);
  if (!m) return;
  // the link works once: the entries must not stay in the address bar or in a home screen icon
  try {
    history.replaceState(null, '', location.pathname + location.search);
  } catch (e) {}
  if (usedHere()) return;
  try {
    const data = JSON.parse(decode(m[1]));
    const items = data && data.items;
    if (!items || typeof items[KEYS[0]] !== 'string') return;
    // every value must be a stored state, nothing else is written
    for (const k of KEYS) if (typeof items[k] === 'string') JSON.parse(items[k]);
    for (const k of KEYS) if (typeof items[k] === 'string') localStorage.setItem(k, items[k]);
    moved = true;
  } catch (e) {}
}
