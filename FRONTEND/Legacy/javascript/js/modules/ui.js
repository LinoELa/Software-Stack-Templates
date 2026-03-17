const statusLabel = {
  draft: "Draft",
  ready: "Ready",
  archived: "Archived"
};

function formatDate(value) {
  return new Intl.DateTimeFormat("en", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  }).format(new Date(value));
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function renderStats(container, stats) {
  container.innerHTML = `
    <span class="stat-chip">Total: ${stats.total}</span>
    <span class="stat-chip">Ready: ${stats.ready}</span>
    <span class="stat-chip">Archived: ${stats.archived}</span>
  `;
}

export function renderMemoList(container, memos) {
  if (memos.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <h3>No memos found</h3>
        <p>Try another search, another status, or create a fresh memo.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = memos
    .map(
      (memo) => `
        <article class="memo-card">
          <div class="memo-card__top">
            <div>
              <span class="status-badge" data-status="${memo.status}">${statusLabel[memo.status]}</span>
              <h3>${escapeHtml(memo.title)}</h3>
            </div>
            <div class="card-actions">
              <button type="button" data-action="edit" data-id="${memo.id}">Edit</button>
              <button type="button" data-action="delete" data-id="${memo.id}">Delete</button>
            </div>
          </div>
          <p>${escapeHtml(memo.content)}</p>
          <div class="memo-card__bottom">
            <small>Updated ${formatDate(memo.updatedAt)}</small>
            <small>Created ${formatDate(memo.createdAt)}</small>
          </div>
        </article>
      `
    )
    .join("");
}

export function fillForm(form, memo) {
  form.querySelector("#memo-id").value = memo.id;
  form.querySelector("#title").value = memo.title;
  form.querySelector("#content").value = memo.content;
  form.querySelector("#status").value = memo.status;
}

export function resetForm(form) {
  form.reset();
  form.querySelector("#memo-id").value = "";
  form.querySelector("#status").value = "draft";
}
