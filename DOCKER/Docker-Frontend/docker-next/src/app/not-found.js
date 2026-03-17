import Link from "next/link";

export default function NotFound() {
  return (
    <main className="page-stack">
      <section className="landing-card">
        <p className="eyebrow">404</p>
        <h1 className="studio-title">This page does not exist in the starter.</h1>
        <p className="lead">Head back to the landing page or open the studio route.</p>
        <div className="action-row">
          <Link className="button button--solid" href="/">
            Go home
          </Link>
          <Link className="button button--ghost" href="/studio">
            Open studio
          </Link>
        </div>
      </section>
    </main>
  );
}
