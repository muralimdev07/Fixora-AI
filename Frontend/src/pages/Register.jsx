import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Info,
  Mail,
  MapPin,
  Phone,
  Store,
  User,
} from 'lucide-react';
import AuthLayout from '../components/auth/AuthLayout';
import FormField from '../components/auth/FormField';
import GoogleAuthButton from '../components/auth/GoogleAuthButton';
import PasswordField from '../components/auth/PasswordField';
import RoleSelector from '../components/auth/RoleSelector';
import { SHOP_SERVICE_CATEGORIES } from '../utils/constants';
import { validateRegisterForm } from '../utils/validation';

const INITIAL_VALUES = {
  role: 'customer',
  fullName: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
  shopName: '',
  shopAddress: '',
  serviceCategories: [],
  shopContact: '',
};

function Register() {
  const [formValues, setFormValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [statusNotice, setStatusNotice] = useState('');

  const updateValidationIfTouched = (nextValues, fieldName) => {
    if (!touched[fieldName]) {
      return;
    }
    const validationErrors = validateRegisterForm(nextValues);
    setErrors((prev) => ({
      ...prev,
      [fieldName]: validationErrors[fieldName] || '',
    }));
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    const nextValues = {
      ...formValues,
      [name]: value,
    };
    setFormValues(nextValues);
    setStatusNotice('');

    updateValidationIfTouched(nextValues, name);
    if (name === 'password' && touched.confirmPassword) {
      const validationErrors = validateRegisterForm(nextValues);
      setErrors((prev) => ({
        ...prev,
        confirmPassword: validationErrors.confirmPassword || '',
      }));
    }
  };

  const handleBlur = (event) => {
    const { name } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));

    const validationErrors = validateRegisterForm(formValues);
    setErrors((prev) => ({
      ...prev,
      [name]: validationErrors[name] || '',
    }));
  };

  const handleRoleChange = (nextRole) => {
    setFormValues((prev) => ({
      ...prev,
      role: nextRole,
    }));
    setStatusNotice('');

    if (nextRole === 'customer') {
      setErrors((prev) => {
        const nextErrors = { ...prev };
        delete nextErrors.shopName;
        delete nextErrors.shopAddress;
        delete nextErrors.serviceCategories;
        delete nextErrors.shopContact;
        return nextErrors;
      });
      setTouched((prev) => {
        const nextTouched = { ...prev };
        delete nextTouched.shopName;
        delete nextTouched.shopAddress;
        delete nextTouched.serviceCategories;
        delete nextTouched.shopContact;
        return nextTouched;
      });
    }
  };

  const handleCategoryToggle = (category) => {
    const exists = formValues.serviceCategories.includes(category);
    const nextCategories = exists
      ? formValues.serviceCategories.filter((item) => item !== category)
      : [...formValues.serviceCategories, category];

    const nextValues = {
      ...formValues,
      serviceCategories: nextCategories,
    };
    setFormValues(nextValues);
    setTouched((prev) => ({ ...prev, serviceCategories: true }));
    setStatusNotice('');

    const validationErrors = validateRegisterForm(nextValues);
    setErrors((prev) => ({
      ...prev,
      serviceCategories: validationErrors.serviceCategories || '',
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateRegisterForm(formValues);
    setErrors(validationErrors);
    setTouched({
      fullName: true,
      email: true,
      phone: true,
      password: true,
      confirmPassword: true,
      ...(formValues.role === 'shop'
        ? {
            shopName: true,
            shopAddress: true,
            serviceCategories: true,
            shopContact: true,
          }
        : {}),
    });

    if (Object.keys(validationErrors).length > 0) {
      setStatusNotice('');
      return;
    }

    const accountLabel =
      formValues.role === 'shop' ? 'Repair Shop' : 'Customer';
    setStatusNotice(
      `${accountLabel} account form validated. Backend registration is not connected yet.`
    );
  };

  const handleGoogleUnavailable = () => {
    const accountLabel =
      formValues.role === 'shop' ? 'Repair Shop' : 'Customer';
    setStatusNotice(
      `Google OAuth UI is ready for ${accountLabel} sign-up. Configure VITE_GOOGLE_CLIENT_ID and backend verification to create the account.`
    );
  };

  const handleGoogleCredential = () => {
    const accountLabel =
      formValues.role === 'shop' ? 'Repair Shop' : 'Customer';
    setStatusNotice(
      `Google credential received for ${accountLabel} sign-up. Backend verification and database account creation are required to finish.`
    );
  };

  return (
    <AuthLayout
      title="Create your Fixora-AI account"
      subtitle="Choose your account type and enter your details to get started."
      panelHeading="Built for device owners and repair specialists alike."
      panelDescription="Register as a Customer to diagnose appliance faults or as a Repair Shop to receive structured visual intake requests and track service records."
    >
      <form className="fx-auth-form" onSubmit={handleSubmit} noValidate>
        <RoleSelector
          selectedRole={formValues.role}
          onSelectRole={handleRoleChange}
        />

        <GoogleAuthButton
          label="Sign up with Google"
          onStatusNotice={handleGoogleUnavailable}
          onCredentialReceived={handleGoogleCredential}
        />

        <div className="fx-auth-divider" aria-hidden="true">
          <span>or register with email</span>
        </div>

        <FormField
          id="register-full-name"
          name="fullName"
          label="Full Name"
          value={formValues.fullName}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Enter your full name"
          autoComplete="name"
          icon={User}
          error={errors.fullName}
          required
        />

        <div className="fx-auth-two-col">
          <FormField
            id="register-email"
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

          <FormField
            id="register-phone"
            name="phone"
            label="Phone Number"
            type="tel"
            value={formValues.phone}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="+1 (555) 234-5678"
            autoComplete="tel"
            icon={Phone}
            error={errors.phone}
            required
          />
        </div>

        <div className="fx-auth-two-col">
          <PasswordField
            id="register-password"
            name="password"
            label="Password"
            value={formValues.password}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Minimum 8 characters"
            autoComplete="new-password"
            error={errors.password}
          />

          <PasswordField
            id="register-confirm-password"
            name="confirmPassword"
            label="Confirm Password"
            value={formValues.confirmPassword}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Re-enter your password"
            autoComplete="new-password"
            error={errors.confirmPassword}
          />
        </div>

        {formValues.role === 'shop' && (
          <div
            className="fx-shop-fields"
            aria-label="Repair Shop Business Details"
          >
            <div className="fx-shop-fields-header">
              <Store size={16} aria-hidden="true" />
              <span>Repair Shop Details</span>
            </div>

            <div className="fx-auth-two-col">
              <FormField
                id="shop-name"
                name="shopName"
                label="Shop Name"
                value={formValues.shopName}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Precision Appliance Repair"
                autoComplete="organization"
                icon={Store}
                error={errors.shopName}
                required
              />

              <FormField
                id="shop-contact"
                name="shopContact"
                label="Contact Number"
                type="tel"
                value={formValues.shopContact}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="+1 (555) 987-6543"
                autoComplete="tel"
                icon={Phone}
                error={errors.shopContact}
                required
              />
            </div>

            <FormField
              id="shop-address"
              name="shopAddress"
              label="Shop Address"
              value={formValues.shopAddress}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Street address, city, and postal code"
              autoComplete="street-address"
              icon={MapPin}
              error={errors.shopAddress}
              required
            />

            <div className="fx-field">
              <span className="fx-field-label">
                <span>Service Categories</span>
                <span className="fx-field-required" aria-hidden="true">
                  *
                </span>
              </span>

              <div
                className="fx-category-grid"
                role="group"
                aria-label="Service Categories"
              >
                {SHOP_SERVICE_CATEGORIES.map((category) => {
                  const isChecked =
                    formValues.serviceCategories.includes(category);
                  return (
                    <label
                      key={category}
                      className={`fx-category-chip ${
                        isChecked ? 'fx-category-active' : ''
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => handleCategoryToggle(category)}
                        className="fx-sr-only"
                      />
                      <span>{category}</span>
                    </label>
                  );
                })}
              </div>

              {errors.serviceCategories && (
                <p className="fx-field-error" role="alert">
                  {errors.serviceCategories}
                </p>
              )}
            </div>
          </div>
        )}

        {statusNotice && (
          <div className="fx-auth-notice" role="status">
            <Info size={17} aria-hidden="true" />
            <span>{statusNotice}</span>
          </div>
        )}

        <button type="submit" className="fx-auth-submit">
          <span>
            {formValues.role === 'shop'
              ? 'Create Repair Shop Account'
              : 'Create Customer Account'}
          </span>
          <ArrowRight size={17} aria-hidden="true" />
        </button>

        <p className="fx-auth-switch">
          Already have an account?{' '}
          <Link to="/login" className="fx-auth-switch-link">
            Sign in
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}

export default Register;
