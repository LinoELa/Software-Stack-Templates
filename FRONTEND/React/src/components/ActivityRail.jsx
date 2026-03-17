import { formatDate } from "@/utils/formatters";

export function ActivityRail({ items }) {
  return (
    <aside id="activity-rail" className="activity-panel">
      <div className="activity-panel__header">
        <div>
          <p className="eyebrow eyebrow--soft">Reference Rail</p>
          <h2>Starter activity feed</h2>
        </div>
      </div>

      <div className="rail-list">
        {items.map((item) => (
          <article key={item.id} className="rail-item">
            <div>
              <h3>{item.title}</h3>
              <p className="rail-note">{item.summary}</p>
            </div>
            <div className="rail-tagline">
              <strong>{item.owner}</strong>
              <div>{formatDate(item.updatedAt)}</div>
            </div>
          </article>
        ))}
      </div>
    </aside>
  );
}
