const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+]?[\d\s()-]{7,18}$/;

export function validateEmail(email) {
  const trimmed = email.trim();
  if (!trimmed) {
    return 'Email address is required.';
  }
  if (!EMAIL_REGEX.test(trimmed)) {
    return 'Enter a valid email address.';
  }
  return '';
}

export function validatePhone(phone, label = 'Phone number') {
  const trimmed = phone.trim();
  if (!trimmed) {
    return `${label} is required.`;
  }
  const digitCount = trimmed.replace(/\D/g, '').length;
  if (!PHONE_REGEX.test(trimmed) || digitCount < 7 || digitCount > 15) {
    return `Enter a valid ${label.toLowerCase()} (7 to 15 digits).`;
  }
  return '';
}

export function validateLoginForm(values) {
  const errors = {};

  const emailError = validateEmail(values.email);
  if (emailError) {
    errors.email = emailError;
  }

  if (!values.password) {
    errors.password = 'Password is required.';
  } else if (values.password.length < 6) {
    errors.password = 'Password must be at least 6 characters.';
  }

  return errors;
}

export function validateRegisterForm(values) {
  const errors = {};

  if (!values.fullName.trim()) {
    errors.fullName = 'Full name is required.';
  } else if (values.fullName.trim().length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.';
  }

  const emailError = validateEmail(values.email);
  if (emailError) {
    errors.email = emailError;
  }

  const phoneError = validatePhone(values.phone, 'Phone number');
  if (phoneError) {
    errors.phone = phoneError;
  }

  if (!values.password) {
    errors.password = 'Password is required.';
  } else if (values.password.length < 8) {
    errors.password = 'Password must be at least 8 characters.';
  }

  if (!values.confirmPassword) {
    errors.confirmPassword = 'Please confirm your password.';
  } else if (values.confirmPassword !== values.password) {
    errors.confirmPassword = 'Passwords do not match.';
  }

  if (values.role === 'shop') {
    if (!values.shopName.trim()) {
      errors.shopName = 'Shop name is required for Repair Shop accounts.';
    } else if (values.shopName.trim().length < 2) {
      errors.shopName = 'Shop name must be at least 2 characters.';
    }

    if (!values.shopAddress.trim()) {
      errors.shopAddress = 'Shop address is required.';
    } else if (values.shopAddress.trim().length < 5) {
      errors.shopAddress = 'Enter a complete shop address.';
    }

    if (values.serviceCategories.length === 0) {
      errors.serviceCategories = 'Select at least one service category.';
    }

    const contactError = validatePhone(values.shopContact, 'Contact number');
    if (contactError) {
      errors.shopContact = contactError;
    }
  }

  return errors;
}
