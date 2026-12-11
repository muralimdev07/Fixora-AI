import { Link } from 'react-router-dom';

/**
 * Reusable empty-state component used across portal pages prior to backend data.
 */
function EmptyState({
  icon: Icon,
  title,
  description,
  primaryAction,
  secondaryAction,
}) {
  return (
    <div className="fx-empty-state">
      {Icon && (
        <div className="fx-empty-icon" aria-hidden="true">
          <Icon size={24} />
        </div>
      )}
      <h3 className="fx-empty-title">{title}</h3>
      <p className="fx-empty-desc">{description}</p>

      {(primaryAction || secondaryAction) && (
        <div className="fx-empty-actions">
          {primaryAction &&
            (primaryAction.to ? (
              <Link to={primaryAction.to} className="fx-pbtn fx-pbtn-primary">
                {primaryAction.label}
              </Link>
            ) : (
              <button
                type="button"
                onClick={primaryAction.onClick}
                className="fx-pbtn fx-pbtn-primary"
              >
                {primaryAction.label}
              </button>
            ))}

          {secondaryAction &&
            (secondaryAction.to ? (
              <Link to={secondaryAction.to} className="fx-pbtn fx-pbtn-outline">
                {secondaryAction.label}
              </Link>
            ) : (
              <button
                type="button"
                onClick={secondaryAction.onClick}
                className="fx-pbtn fx-pbtn-outline"
              >
                {secondaryAction.label}
              </button>
            ))}
        </div>
      )}
    </div>
  );
}

export default EmptyState;
