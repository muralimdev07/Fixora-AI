/**
 * Reusable feature card for the Core Features grid.
 */
function FeatureCard({ icon: Icon, title, description, accent = 'blue' }) {
  return (
    <article className="fx-feature-card">
      <div className={`fx-feature-icon fx-accent-${accent}`} aria-hidden="true">
        <Icon size={22} strokeWidth={2} />
      </div>
      <h3 className="fx-feature-title">{title}</h3>
      <p className="fx-feature-desc">{description}</p>
    </article>
  );
}

export default FeatureCard;
