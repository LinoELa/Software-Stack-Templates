import { startTransition, useDeferredValue, useEffect, useState } from "react";
import { demoMemos } from "@/data/demo-memos";
import { formatDate, slugify } from "@/utils/formatters";

const STORAGE_KEY = "react-starter-memos";

function loadInitialMemos() {
  const storedValue = window.localStorage.getItem(STORAGE_KEY);

  if (!storedValue) {
    return demoMemos;
  }

  try {
    return JSON.parse(storedValue);
  } catch {
    return demoMemos;
  }
}

export function MemoBoard() {
  const [memos, setMemos] = useState([]);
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
    setMemos(loadInitialMemos());
  }, []);

  useEffect(() => {
    if (memos.length === 0) {
      window.localStorage.removeItem(STORAGE_KEY);
      return;
    }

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
        id: `${slugify(title)}-${Date.now()}`,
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

  function loadDemoData() {
    startTransition(() => {
      setMemos(demoMemos);
      setSearch("");
      setStatus("all");
    });
  }

  function clearBoard() {
    startTransition(() => {
      setMemos([]);
      window.localStorage.removeItem(STORAGE_KEY);
    });
  }

  function cycleStatus(id) {
    const nextStatus = {
      draft: "working",
      working: "ready",
      ready: "archived",
      archived: "draft"
    };

    setMemos((currentMemos) =>
      currentMemos.map((memo) =>
        memo.id === id
          ? {
              ...memo,
              status: nextStatus[memo.status],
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
    <section id="memo-board" className="memo-panel">
      <div className="memo-panel__header">
        <div>
          <p className="eyebrow">Interactive Board</p>
          <h2>Reusable client-side workspace</h2>
        </div>
        <div className="memo-actions">
          <button className="button button--soft" type="button" onClick={loadDemoData}>
            Restore demo data
          </button>
          <button className="button button--danger" type="button" onClick={clearBoard}>
            Clear board
          </button>
        </div>
      </div>

      <div className="memo-grid">
        <form className="memo-form" onSubmit={handleSubmit}>
          <div className="memo-form__row">
            <input
              name="title"
              value={draft.title}
              onChange={updateDraft}
              placeholder="Memo title"
              maxLength={120}
            />
            <input
              name="owner"
              value={draft.owner}
              onChange={updateDraft}
              placeholder="Owner"
              maxLength={50}
            />
          </div>

          <div className="memo-form__row">
            <input
              name="lane"
              value={draft.lane}
              onChange={updateDraft}
              placeholder="Lane or team"
              maxLength={50}
            />
            <select name="status" value={draft.status} onChange={updateDraft}>
              <option value="draft">Draft</option>
              <option value="working">Working</option>
              <option value="ready">Ready</option>
              <option value="archived">Archived</option>
            </select>
          </div>

          <textarea
            name="summary"
            value={draft.summary}
            onChange={updateDraft}
            rows="4"
            placeholder="What needs to happen next?"
            maxLength={500}
          />

          <button className="button button--solid" type="submit">
            Save memo
          </button>
        </form>

        <div className="memo-toolbar">
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search titles, owners, lanes or summaries"
          />
          <select value={status} onChange={(event) => setStatus(event.target.value)}>
            <option value="all">All statuses</option>
            <option value="draft">Draft</option>
            <option value="working">Working</option>
            <option value="ready">Ready</option>
            <option value="archived">Archived</option>
          </select>
        </div>

        <div className="memo-list">
          {visibleMemos.length === 0 ? (
            <div className="empty-state">
              <h3>No memos match the current view.</h3>
              <p>Try another search or add a fresh memo to seed the board.</p>
            </div>
          ) : (
            visibleMemos.map((memo) => (
              <article key={memo.id} className="memo-card">
                <div className="memo-card__top">
                  <div>
                    <span className="status-pill" data-status={memo.status}>
                      {memo.status}
                    </span>
                    <h3>{memo.title}</h3>
                  </div>
                  <div className="memo-actions">
                    <button className="button button--soft" type="button" onClick={() => cycleStatus(memo.id)}>
                      Cycle status
                    </button>
                    <button className="button button--danger" type="button" onClick={() => removeMemo(memo.id)}>
                      Remove
                    </button>
                  </div>
                </div>

                <p>{memo.summary}</p>

                <div className="memo-card__meta">
                  <span>{memo.owner}</span>
                  <span>{memo.lane}</span>
                  <span>Updated {formatDate(memo.updatedAt)}</span>
                </div>
              </article>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
