/**
 * Reusable controlled form input field with optional leading icon,
 * trailing slot, and validation error message.
 */
function FormField({
  id,
  name,
  label,
  type = 'text',
  value,
  onChange,
  onBlur,
  placeholder,
  autoComplete,
  icon: Icon,
  rightElement,
  error,
  required = false,
}) {
  return (
    <div className="fx-field">
      <label htmlFor={id} className="fx-field-label">
        <span>{label}</span>
        {required && (
          <span className="fx-field-required" aria-hidden="true">
            *
          </span>
        )}
      </label>

      <div
        className={`fx-input-wrap ${error ? 'fx-input-error' : ''} ${
          Icon ? 'fx-has-left-icon' : ''
        } ${rightElement ? 'fx-has-right-slot' : ''}`}
      >
        {Icon && (
          <span className="fx-input-icon" aria-hidden="true">
            <Icon size={17} />
          </span>
        )}

        <input
          id={id}
          name={name || id}
          type={type}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className="fx-input"
        />

        {rightElement && (
          <div className="fx-input-right">{rightElement}</div>
        )}
      </div>

      {error && (
        <p id={`${id}-error`} className="fx-field-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export default FormField;
