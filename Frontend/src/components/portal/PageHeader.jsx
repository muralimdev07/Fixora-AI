/**
 * Reusable header block for Fixora-AI portal and workflow pages.
 */
function PageHeader({ kicker, icon: Icon, title, subtitle, actions }) {
  return (
    <div className="fx-page-header">
      <div>
        {kicker && (
          <div className="fx-page-kicker">
            {Icon && <Icon size={14} aria-hidden="true" />}
            <span>{kicker}</span>
          </div>
        )}
        <h1 className="fx-page-title">{title}</h1>
        {subtitle && <p className="fx-page-subtitle">{subtitle}</p>}
      </div>

      {actions && <div className="fx-page-header-actions">{actions}</div>}
    </div>
  );
}

export default PageHeader;
