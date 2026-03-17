import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="brand">
        <span className="brand__title">Signal Deck</span>
        <span className="brand__meta">Next starter for studio apps and content-heavy products</span>
      </div>

      <nav className="site-nav" aria-label="Primary">
        <Link href="/">Home</Link>
        <Link href="/studio">Studio</Link>
        <a href="/api/health">API Health</a>
        <a href="/api/memos">API Memos</a>
      </nav>
    </header>
  );
}
