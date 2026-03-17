import { demoMemos } from "../../data/mocks.js";
import { clearStoredMemos, loadMemos, saveMemos } from "./storage.js";

const createId = () =>
  window.crypto?.randomUUID?.() ??
  `memo-${Date.now()}-${Math.random().toString(16).slice(2)}`;

export const state = {
  memos: loadMemos(),
  search: "",
  filter: "all",
  editingId: null
};

function commit() {
  saveMemos(state.memos);
}

export function ensureDemoData() {
  if (state.memos.length === 0) {
    state.memos = demoMemos.map((memo) => ({ ...memo }));
    commit();
  }
}

export function resetWithDemoData() {
  state.memos = demoMemos.map((memo) => ({ ...memo }));
  state.editingId = null;
  commit();
}

export function clearAllMemos() {
  state.memos = [];
  state.editingId = null;
  clearStoredMemos();
}

export function setSearch(value) {
  state.search = value.trim().toLowerCase();
}

export function setFilter(value) {
  state.filter = value;
}

export function startEditing(id) {
  state.editingId = id;
  return state.memos.find((memo) => memo.id === id) ?? null;
}

export function cancelEditing() {
  state.editingId = null;
}

export function saveMemo({ title, content, status }) {
  const normalizedMemo = {
    title: title.trim(),
    content: content.trim(),
    status,
    updatedAt: new Date().toISOString()
  };

  if (state.editingId) {
    state.memos = state.memos.map((memo) =>
      memo.id === state.editingId
        ? {
            ...memo,
            ...normalizedMemo
          }
        : memo
    );
  } else {
    state.memos.unshift({
      id: createId(),
      createdAt: new Date().toISOString(),
      ...normalizedMemo
    });
  }

  state.editingId = null;
  commit();
}

export function removeMemo(id) {
  state.memos = state.memos.filter((memo) => memo.id !== id);

  if (state.editingId === id) {
    state.editingId = null;
  }

  commit();
}

export function getVisibleMemos() {
  return [...state.memos]
    .filter((memo) => {
      const matchesSearch =
        state.search.length === 0 ||
        `${memo.title} ${memo.content}`.toLowerCase().includes(state.search);
      const matchesFilter = state.filter === "all" || memo.status === state.filter;
      return matchesSearch && matchesFilter;
    })
    .sort((left, right) => new Date(right.updatedAt) - new Date(left.updatedAt));
}

export function getStats() {
  return {
    total: state.memos.length,
    ready: state.memos.filter((memo) => memo.status === "ready").length,
    archived: state.memos.filter((memo) => memo.status === "archived").length
  };
}
