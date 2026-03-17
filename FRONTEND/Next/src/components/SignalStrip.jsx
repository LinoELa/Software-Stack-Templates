const signals = [
  {
    title: "Server-first pages",
    body: "The landing route is ready for server components and data loading from the start."
  },
  {
    title: "Interactive studio",
    body: "A client-side workspace is already wired for local state, filtering, and local storage."
  },
  {
    title: "Route handlers included",
    body: "The starter exposes `/api/health` and `/api/memos` so you can grow into real data flows."
  }
];

export function SignalStrip() {
  return (
    <section className="signal-strip">
      {signals.map((signal) => (
        <article key={signal.title} className="signal-card">
          <p className="eyebrow eyebrow--cool">Included</p>
          <h2>{signal.title}</h2>
          <p>{signal.body}</p>
        </article>
      ))}
    </section>
  );
}
