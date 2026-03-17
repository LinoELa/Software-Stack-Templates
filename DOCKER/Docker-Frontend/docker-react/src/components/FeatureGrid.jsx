const featureCards = [
  {
    title: "Intentional structure",
    body: "Components, data, and utility helpers are separated so the project can grow without turning noisy."
  },
  {
    title: "Modern React patterns",
    body: "The starter demonstrates React 19-friendly client logic with `useDeferredValue` and transitions."
  },
  {
    title: "Design worth keeping",
    body: "The UI already has a visual direction, so you can refine a real interface instead of restyling a blank app."
  }
];

export function FeatureGrid() {
  return (
    <section id="feature-grid" className="feature-grid" aria-label="Starter features">
      {featureCards.map((item) => (
        <article key={item.title} className="feature-card">
          <p className="eyebrow eyebrow--soft">Included</p>
          <h2>{item.title}</h2>
          <p>{item.body}</p>
        </article>
      ))}
    </section>
  );
}
