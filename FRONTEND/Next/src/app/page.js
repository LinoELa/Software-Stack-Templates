import Link from "next/link";
import { SignalStrip } from "@/components/SignalStrip";
import { demoMemos } from "@/lib/demo-memos";
import { formatDate } from "@/lib/formatters";

export default function HomePage() {
  const featured = demoMemos[0];

  return (
    <main className="page-stack">
      <section className="landing-grid">
        <div className="landing-copy">
          <p className="eyebrow">Next.js App Router Starter</p>
          <h1>Server-first structure with room for richer client-side flows.</h1>
          <p className="lead">
            This starter is built for content-heavy products, operational dashboards, and teams that want a
            serious project shape before the first feature lands.
          </p>
          <div className="action-row">
            <Link className="button button--solid" href="/studio">
              Open the studio
            </Link>
            <a className="button button--ghost" href="/api/health">
              Inspect the health route
            </a>
          </div>
        </div>

        <aside className="landing-card">
          <p className="eyebrow eyebrow--cool">Featured note</p>
          <h2>{featured.title}</h2>
          <p>{featured.summary}</p>
          <dl className="mini-meta">
            <div>
              <dt>Owner</dt>
              <dd>{featured.owner}</dd>
            </div>
            <div>
              <dt>Lane</dt>
              <dd>{featured.lane}</dd>
            </div>
            <div>
              <dt>Updated</dt>
              <dd>{formatDate(featured.updatedAt)}</dd>
            </div>
          </dl>
        </aside>
      </section>

      <SignalStrip />

      <section className="showcase-grid">
        {demoMemos.slice(0, 3).map((memo) => (
          <article key={memo.id} className="showcase-card">
            <span className="status-pill" data-status={memo.status}>
              {memo.status}
            </span>
            <h3>{memo.title}</h3>
            <p>{memo.summary}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
