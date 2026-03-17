import {
  cancelEditing,
  clearAllMemos,
  ensureDemoData,
  getStats,
  getVisibleMemos,
  removeMemo,
  resetWithDemoData,
  saveMemo,
  setFilter,
  setSearch,
  startEditing,
  state
} from "./modules/state.js";
import { fillForm, renderMemoList, renderStats, resetForm } from "./modules/ui.js";

const form = document.querySelector("#memo-form");
const formTitle = document.querySelector("#form-title");
const cancelEditButton = document.querySelector("#cancel-edit");
const searchInput = document.querySelector("#search");
const filterStatus = document.querySelector("#filter-status");
const memoList = document.querySelector("#memo-list");
const statsContainer = document.querySelector("#stats");
const loadDemoButton = document.querySelector("#load-demo");
const clearAllButton = document.querySelector("#clear-all");

function syncEditingUi() {
  const isEditing = Boolean(state.editingId);
  formTitle.textContent = isEditing ? "Edit memo" : "Create memo";
  cancelEditButton.hidden = !isEditing;
}

function render() {
  renderStats(statsContainer, getStats());
  renderMemoList(memoList, getVisibleMemos());
  syncEditingUi();
}

ensureDemoData();
render();

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(form);
  saveMemo({
    title: String(formData.get("title") ?? ""),
    content: String(formData.get("content") ?? ""),
    status: String(formData.get("status") ?? "draft")
  });

  resetForm(form);
  render();
});

cancelEditButton.addEventListener("click", () => {
  cancelEditing();
  resetForm(form);
  render();
});

searchInput.addEventListener("input", (event) => {
  setSearch(event.target.value);
  render();
});

filterStatus.addEventListener("change", (event) => {
  setFilter(event.target.value);
  render();
});

memoList.addEventListener("click", (event) => {
  const target = event.target.closest("[data-action]");

  if (!target) {
    return;
  }

  const { action, id } = target.dataset;

  if (action === "edit") {
    const memo = startEditing(id);
    if (memo) {
      fillForm(form, memo);
      render();
    }
  }

  if (action === "delete") {
    removeMemo(id);
    render();
  }
});

loadDemoButton.addEventListener("click", () => {
  resetWithDemoData();
  resetForm(form);
  render();
});

clearAllButton.addEventListener("click", () => {
  clearAllMemos();
  resetForm(form);
  render();
});
