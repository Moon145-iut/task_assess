const AUTH_ERROR_MESSAGES: Record<string, string> = {
  "auth/email-already-in-use": "An account with this email already exists.",
  "auth/weak-password": "Password must be at least 6 characters.",
  "auth/invalid-email": "Please enter a valid email address.",
  "auth/invalid-credential": "Invalid email or password.",
  "auth/wrong-password": "Invalid email or password.",
  "auth/user-not-found": "Invalid email or password.",
  "auth/user-disabled": "This Firebase user account has been disabled.",
  "auth/too-many-requests": "Too many attempts. Please try again later.",
  "auth/network-request-failed": "Network error. Check your connection.",
  "auth/operation-not-allowed": "Email/password sign-up is disabled in Firebase. Enable Authentication > Sign-in method > Email/Password.",
  "auth/admin-restricted-operation": "Firebase is blocking public account creation for this project. Enable email/password sign-up or remove the restriction.",
  "auth/configuration-not-found": "Firebase Authentication is not configured for this project. Enable Authentication in the Firebase Console.",
  "auth/invalid-api-key": "The Firebase API key is invalid. Check frontend/.env against your Firebase web app config.",
  "auth/app-not-authorized": "This app or domain is not authorized for Firebase Auth. Add localhost to Firebase Auth authorized domains.",
};

export function getFirebaseAuthError(error: unknown, fallback: string): string {
  const code = getErrorCode(error);
  if (!code) return fallback;

  const message = AUTH_ERROR_MESSAGES[code] || fallback;
  return `${message} (${code})`;
}

function getErrorCode(error: unknown): string | null {
  if (!error || typeof error !== "object" || !("code" in error)) {
    return null;
  }

  const code = (error as { code?: unknown }).code;
  return typeof code === "string" ? code : null;
}
