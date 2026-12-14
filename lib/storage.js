const KEY = 'rb-durum';
const KEEP = ['bag', 'wish', 'recent', 'size', 'mm', 'note', 'bagGift', 'sort', 'shipm', 'paym'];

export function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; }
}

export function save(state) {
  try { localStorage.setItem(KEY, JSON.stringify(Object.fromEntries(KEEP.map(k => [k, state[k]])))); } catch {}
}
