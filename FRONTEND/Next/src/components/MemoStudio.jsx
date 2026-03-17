"use client";

import { startTransition, useDeferredValue, useEffect, useState } from "react";
import { createMemoId, formatDate } from "@/lib/formatters";

const STORAGE_KEY = "next-signal-deck";

export function MemoStudio({ initialMemos }) {
  const [memos, setMemos] = useState(initialMemos);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [draft, setDraft] = useState({
    title: "",
    owner: "",
    lane: "",
    summary: "",
    status: "draft"
  });

  useEffect(() => {
    const storedValue = window.localStorage.getItem(STORAGE_KEY);

    if (!storedValue) {
      return;
    }

    try {
      setMemos(JSON.parse(storedValue));
    } catch {
      setMemos(initialMemos);
    }
  }, [initialMemos]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(memos));
  }, [memos]);

  const deferredSearch = useDeferredValue(search);
  const normalizedSearch = deferredSearch.trim().toLowerCase();
  const visibleMemos = memos.filter((memo) => {
    const matchesSearch =
      normalizedSearch.length === 0 ||
      `${memo.title} ${memo.summary} ${memo.owner} ${memo.lane}`.toLowerCase().includes(normalizedSearch);
    const matchesStatus = status === "all" || memo.status === status;
    return matchesSearch && matchesStatus;
  });

  function updateDraft(event) {
    const { name, value } = event.target;
    setDraft((currentDraft) => ({
      ...currentDraft,
      [name]: value
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const title = draft.title.trim();
    const owner = draft.owner.trim();
    const lane = draft.lane.trim();
    const summary = draft.summary.trim();

    if (!title || !owner || !lane || !summary) {
      return;
    }

    setMemos((currentMemos) => [
      {
        id: createMemoId(title),
        title,
        owner,
        lane,
        summary,
        status: draft.status,
        updatedAt: new Date().toISOString()
      },
      ...currentMemos
    ]);

    setDraft({
      title: "",
      owner: "",
      lane: "",
      summary: "",
      status: "draft"
    });
  }

  function restoreSeedData() {
    startTransition(() => {
      setMemos(initialMemos);
      setSearch("");
      setStatus("all");
    });
  }

  function archiveMemo(id) {
    setMemos((currentMemos) =>
      currentMemos.map((memo) =>
        memo.id === id
          ? {
              ...memo,
              status: memo.status === "archived" ? "draft" : "archived",
              updatedAt: new Date().toISOString()
            }
          : memo
      )
    );
  }

  function removeMemo(id) {
    setMemos((currentMemos) => currentMemos.filter((memo) => memo.id !== id));
  }

  return (
    <section className="studio-grid">
      <aside className="panel">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">Compose</p>
            <h2>Create a fresh memo</h2>
          </div>
        </div>

        <form className="editor-form" onSubmit={handleSubmit}>
          <input name="title" value={draft.title} onChange={updateDraft} placeholder="Memo title" />
          <div className="inline-fields">
            <input name="owner" value={draft.owner} onChange={updateDraft} placeholder="Owner" />
            <input name="lane" value={draft.lane} onChange={updateDraft} placeholder="Lane" />
          </div>
          <div className="inline-fields">
            <select name="status" value={draft.status} onChange={updateDraft}>
              <option value="draft">Draft</option>
              <option value="working">Working</option>
              <option value="ready">Ready</option>
              <option value="archived">Archived</option>
            </select>
            <button className="button button--ghost" type="button" onClick={restoreSeedData}>
              Restore starter data
            </button>
          </div>
          <textarea
            name="summary"
            rows="6"
            value={draft.summary}
            onChange={updateDraft}
            placeholder="Describe the next action or context."
          />
          <button className="button button--solid" type="submit">
            Save memo
          </button>
        </form>
      </aside>

      <section className="panel">
        <div className="panel-heading">
          <div>
            <p className="eyebrow eyebrow--cool">Board</p>
            <h2>Current studio signals</h2>
          </div>
        </div>

        <div className="toolbar">
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search the board"
          />
          <select value={status} onChange={(event) => setStatus(event.target.value)}>
            <option value="all">All statuses</option>
            <option value="draft">Draft</option>
            <option value="working">Working</option>
            <option value="ready">Ready</option>
            <option value="archived">Archived</option>
          </select>
        </div>

        <div className="card-stack">
          {visibleMemos.length === 0 ? (
            <div className="empty-state">
              <h3>No memos match this view.</h3>
              <p>Try another filter or restore the starter data.</p>
            </div>
          ) : (
            visibleMemos.map((memo) => (
              <article key={memo.id} className="studio-card">
                <div className="studio-card__top">
                  <div>
                    <span className="status-pill" data-status={memo.status}>
                      {memo.status}
                    </span>
                    <h3>{memo.title}</h3>
                  </div>
                  <div className="action-row">
                    <button className="button button--ghost" type="button" onClick={() => archiveMemo(memo.id)}>
                      Toggle archive
                    </button>
                    <button className="button button--danger" type="button" onClick={() => removeMemo(memo.id)}>
                      Remove
                    </button>
                  </div>
                </div>
                <p>{memo.summary}</p>
                <div className="mini-meta mini-meta--inline">
                  <div>
                    <dt>Owner</dt>
                    <dd>{memo.owner}</dd>
                  </div>
                  <div>
                    <dt>Lane</dt>
                    <dd>{memo.lane}</dd>
                  </div>
                  <div>
                    <dt>Updated</dt>
                    <dd>{formatDate(memo.updatedAt)}</dd>
                  </div>
                </div>
              </article>
            ))
          )}
        </div>
      </section>
    </section>
  );
}
