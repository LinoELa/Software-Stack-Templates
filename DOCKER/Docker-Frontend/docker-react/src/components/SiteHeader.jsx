export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="brand">
        <span className="brand__title">Field Notes</span>
        <span className="brand__meta">React starter for dashboards and internal tools</span>
      </div>

      <nav className="site-nav" aria-label="Primary">
        <a className="nav-link" href="#feature-grid">
          Structure
        </a>
        <a className="nav-link" href="#memo-board">
          Memos
        </a>
        <a className="nav-link" href="#activity-rail">
          Activity
        </a>
      </nav>
    </header>
  );
}
