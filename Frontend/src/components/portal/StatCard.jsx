/**
 * Reusable summary metric card for portal overview strips.
 */
function StatCard({ icon: Icon, label, value, hint, tone = 'blue' }) {
  return (
    <article className="fx-stat-card">
      {Icon && (
        <div className={`fx-stat-icon fx-stat-${tone}`} aria-hidden="true">
          <Icon size={20} />
        </div>
      )}
      <div>
        <div className="fx-stat-label">{label}</div>
        <div className="fx-stat-value">{value}</div>
        {hint && <div className="fx-stat-hint">{hint}</div>}
      </div>
    </article>
  );
}

export default StatCard;
