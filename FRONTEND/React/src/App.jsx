import { ActivityRail } from "@/components/ActivityRail";
import { FeatureGrid } from "@/components/FeatureGrid";
import { MemoBoard } from "@/components/MemoBoard";
import { SiteHeader } from "@/components/SiteHeader";
import { demoMemos } from "@/data/demo-memos";

export default function App() {
  const featuredMemo = demoMemos[0];

  return (
    <div className="page-shell">
      <SiteHeader />

      <main className="page-content">
        <section className="hero">
          <div className="hero__copy">
            <p className="eyebrow">React + Vite Starter</p>
            <h1>Build a sharp frontend without starting from a blank canvas.</h1>
            <p className="lead">
              This starter is set up for product dashboards, admin tools, internal portals, or client-side
              applications that need fast iteration and a clear component structure from day one.
            </p>
            <div className="hero__actions">
              <a className="button button--solid" href="#memo-board">
                Open the memo board
              </a>
              <a className="button button--ghost" href="#feature-grid">
                Review the structure
              </a>
            </div>
          </div>

          <aside className="hero-card">
            <p className="eyebrow eyebrow--soft">Starter Snapshot</p>
            <h2>{featuredMemo.title}</h2>
            <p>{featuredMemo.summary}</p>
            <ul className="hero-card__list">
              <li>Vite for fast dev and build</li>
              <li>Alias imports via `@/`</li>
              <li>Reusable dashboard primitives</li>
              <li>React 19 client patterns</li>
            </ul>
          </aside>
        </section>

        <FeatureGrid />

        <section className="workspace">
          <MemoBoard />
          <ActivityRail items={demoMemos.slice(0, 4)} />
        </section>
      </main>
    </div>
  );
}
