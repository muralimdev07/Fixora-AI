import { useState } from 'react';
import { Eye, EyeOff, Lock } from 'lucide-react';
import FormField from './FormField';

/**
 * Reusable password input with Lucide show/hide toggle.
 */
function PasswordField({
  id,
  name,
  label,
  value,
  onChange,
  onBlur,
  placeholder,
  autoComplete,
  error,
  required = true,
}) {
  const [visible, setVisible] = useState(false);

  return (
    <FormField
      id={id}
      name={name}
      label={label}
      type={visible ? 'text' : 'password'}
      value={value}
      onChange={onChange}
      onBlur={onBlur}
      placeholder={placeholder}
      autoComplete={autoComplete}
      icon={Lock}
      error={error}
      required={required}
      rightElement={
        <button
          type="button"
          className="fx-password-toggle"
          onClick={() => setVisible((prev) => !prev)}
          aria-label={visible ? `Hide ${label}` : `Show ${label}`}
          aria-pressed={visible}
        >
          {visible ? <EyeOff size={17} /> : <Eye size={17} />}
        </button>
      }
    />
  );
}

export default PasswordField;
