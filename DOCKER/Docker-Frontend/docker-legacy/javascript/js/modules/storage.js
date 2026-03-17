const STORAGE_KEY = "legacy-memo-board";

export function loadMemos() {
  try {
    const rawValue = window.localStorage.getItem(STORAGE_KEY);
    return rawValue ? JSON.parse(rawValue) : [];
  } catch {
    return [];
  }
}

export function saveMemos(memos) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(memos));
}

export function clearStoredMemos() {
  window.localStorage.removeItem(STORAGE_KEY);
}
