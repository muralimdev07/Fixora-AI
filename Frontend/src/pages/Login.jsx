import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Info, Mail } from 'lucide-react';
import AuthLayout from '../components/auth/AuthLayout';
import FormField from '../components/auth/FormField';
import GoogleAuthButton from '../components/auth/GoogleAuthButton';
import PasswordField from '../components/auth/PasswordField';
import { validateLoginForm } from '../utils/validation';

function Login() {
  const [formValues, setFormValues] = useState({
    email: '',
    password: '',
    rememberMe: false,
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [statusNotice, setStatusNotice] = useState('');

  const handleChange = (event) => {
    const { name, type, value, checked } = event.target;
    const nextValue = type === 'checkbox' ? checked : value;

    const updatedValues = {
      ...formValues,
      [name]: nextValue,
    };
    setFormValues(updatedValues);
    setStatusNotice('');

    if (touched[name]) {
      const validationErrors = validateLoginForm(updatedValues);
      setErrors((prev) => ({
        ...prev,
        [name]: validationErrors[name] || '',
      }));
    }
  };

  const handleBlur = (event) => {
    const { name } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));

    const validationErrors = validateLoginForm(formValues);
    setErrors((prev) => ({
      ...prev,
      [name]: validationErrors[name] || '',
    }));
  };

  const handleForgotPassword = (event) => {
    event.preventDefault();
    setStatusNotice(
      'Password recovery will be available once backend authentication is connected.'
    );
  };

  const handleGoogleCredential = () => {
    setStatusNotice(
      'Google credential received. Backend token verification is required before completing sign-in.'
    );
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateLoginForm(formValues);
    setErrors(validationErrors);
    setTouched({ email: true, password: true });

    if (Object.keys(validationErrors).length > 0) {
      setStatusNotice('');
      return;
    }

    setStatusNotice(
      'Form inputs are valid. Backend authentication is not connected yet.'
    );
  };

  return (
    <AuthLayout
      title="Sign in to Fixora-AI"
      subtitle="Access your visual fault diagnostics, repair history, and service portal."
      panelHeading="Smarter fault diagnostics start with a single image."
      panelDescription="Sign in to upload appliance photos, review AI safety assessments, or manage incoming repair jobs from your shop portal."
    >
      <form className="fx-auth-form" onSubmit={handleSubmit} noValidate>
        <GoogleAuthButton
          label="Continue with Google"
          onStatusNotice={setStatusNotice}
          onCredentialReceived={handleGoogleCredential}
        />

        <div className="fx-auth-divider" aria-hidden="true">
          <span>or continue with email</span>
        </div>

        <FormField
          id="login-email"
          name="email"
          label="Email Address"
          type="email"
          value={formValues.email}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="you@example.com"
          autoComplete="email"
          icon={Mail}
          error={errors.email}
          required
        />

        <PasswordField
          id="login-password"
          name="password"
          label="Password"
          value={formValues.password}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Enter your password"
          autoComplete="current-password"
          error={errors.password}
        />

        <div className="fx-auth-row">
          <label className="fx-checkbox-label" htmlFor="rememberMe">
            <input
              id="rememberMe"
              name="rememberMe"
              type="checkbox"
              checked={formValues.rememberMe}
              onChange={handleChange}
              className="fx-checkbox"
            />
            <span>Remember me</span>
          </label>

          <a
            href="#forgot-password"
            onClick={handleForgotPassword}
            className="fx-auth-inline-link"
          >
            Forgot password?
          </a>
        </div>

        {statusNotice && (
          <div className="fx-auth-notice" role="status">
            <Info size={17} aria-hidden="true" />
            <span>{statusNotice}</span>
          </div>
        )}

        <button type="submit" className="fx-auth-submit">
          <span>Login</span>
          <ArrowRight size={17} aria-hidden="true" />
        </button>

        <p className="fx-auth-switch">
          Don&apos;t have an account?{' '}
          <Link to="/register" className="fx-auth-switch-link">
            Create a new account
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}

export default Login;
