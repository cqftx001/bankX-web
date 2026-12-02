/**
 * Storage key for JWT token in localStorage.
 * Centralized so we don't accidentally use different keys in different places.
 */
const TOKEN_KEY = 'bankx_token';

/**
 * Helpers for token persistence.
 * Using localStorage = token survives page refresh & new tabs (good for demo).
 *
 * Trade-off: localStorage is vulnerable to XSS. Production banking systems
 * should use httpOnly cookies, but that requires backend cookie support
 * which we haven't implemented yet.
 *
 * Lives in its own module so both the axios client and the auth store can
 * import it without a circular dependency.
 */
export const tokenStorage = {
  get: (): string | null => localStorage.getItem(TOKEN_KEY),
  set: (token: string): void => localStorage.setItem(TOKEN_KEY, token),
  clear: (): void => localStorage.removeItem(TOKEN_KEY),
};
