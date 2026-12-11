const GIS_SCRIPT_URL = 'https://accounts.google.com/gsi/client';
const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || '';

let scriptLoadPromise = null;

/**
 * Returns whether a frontend Google OAuth Client ID is configured via Vite env.
 */
export function isGoogleAuthConfigured() {
  return Boolean(GOOGLE_CLIENT_ID.trim());
}

/**
 * Dynamically loads Google Identity Services when VITE_GOOGLE_CLIENT_ID is configured.
 */
export function loadGoogleIdentityScript() {
  if (!isGoogleAuthConfigured()) {
    return Promise.resolve(false);
  }

  if (typeof window === 'undefined') {
    return Promise.resolve(false);
  }

  if (window.google?.accounts?.id) {
    return Promise.resolve(true);
  }

  if (scriptLoadPromise) {
    return scriptLoadPromise;
  }

  scriptLoadPromise = new Promise((resolve) => {
    const existingScript = document.querySelector(
      `script[src="${GIS_SCRIPT_URL}"]`
    );

    if (existingScript) {
      existingScript.addEventListener('load', () => resolve(true), {
        once: true,
      });
      existingScript.addEventListener('error', () => resolve(false), {
        once: true,
      });
      return;
    }

    const script = document.createElement('script');
    script.src = GIS_SCRIPT_URL;
    script.async = true;
    script.defer = true;
    script.onload = () => resolve(Boolean(window.google?.accounts?.id));
    script.onerror = () => resolve(false);
    document.head.appendChild(script);
  });

  return scriptLoadPromise;
}

/**
 * Initializes Google Identity Services ID client without fabricating auth state.
 * The returned credential must be verified by the backend before signing in.
 */
export async function initializeGoogleIdentity({ onCredential, onUnavailable }) {
  if (!isGoogleAuthConfigured()) {
    if (onUnavailable) {
      onUnavailable(
        'Google OAuth UI is ready. Configure VITE_GOOGLE_CLIENT_ID and backend token verification to enable Google authentication.'
      );
    }
    return false;
  }

  const loaded = await loadGoogleIdentityScript();
  if (!loaded || !window.google?.accounts?.id) {
    if (onUnavailable) {
      onUnavailable(
        'Google Identity Services could not be loaded. Check network connectivity or browser settings.'
      );
    }
    return false;
  }

  window.google.accounts.id.initialize({
    client_id: GOOGLE_CLIENT_ID.trim(),
    callback: (response) => {
      if (response?.credential && onCredential) {
        onCredential(response.credential);
      }
    },
  });

  window.google.accounts.id.prompt();
  return true;
}
