import './StatCard.css';

export default function StatCard({
  title,
  value,
  icon: Icon,
  trend,
  tone = 'purple',
  caption,
}) {
  return (
    <article className="stat-card">
      <div className="stat-card__top">
        <span className="stat-card__label">{title}</span>
        {Icon && (
          <span
            className={`stat-card__icon stat-card__icon--${tone}`}
            aria-hidden="true"
          >
            <Icon size={18} strokeWidth={2.1} />
          </span>
        )}
      </div>

      <div className="stat-card__value-row">
        <strong className="stat-card__value">{value}</strong>
        {trend && (
          <span className={`stat-card__trend stat-card__trend--${tone}`}>
            {trend}
          </span>
        )}
      </div>

      {caption && <p className="stat-card__caption">{caption}</p>}
    </article>
  );
}
