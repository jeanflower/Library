// Fake sign-in for the browser: remembers which fake account is "signed in".
// A real app would hold the identity provider's token here instead.

export interface Session {
  uid: string;
  token: string;
  displayName: string;
}

const KEY = "library.session";

export function getSession(): Session | null {
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Session) : null;
  } catch {
    return null;
  }
}

export function setSession(session: Session): void {
  window.localStorage.setItem(KEY, JSON.stringify(session));
}

export function clearSession(): void {
  window.localStorage.removeItem(KEY);
}
