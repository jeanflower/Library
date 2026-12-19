// Stand-in for real identity-token verification (for example Firebase Admin
// verifyIdToken). A real system checks a signed token; here a token is valid
// only if it matches the fixed token for that uid.
//
// Everything after verification (role lookup, permission checks) works as it
// would in production, so routes never know the tokens are fake.

import type { Role } from "./rbacPolicy";

export interface AuthenticatedUser {
  uid: string;
  email: string;
  displayName: string;
  roles: Role[];
}

interface FakeAccount extends AuthenticatedUser {
  token: string;
}

export const FAKE_ACCOUNTS: readonly FakeAccount[] = [
  { uid: "u-admin", token: "fake-token-admin", email: "ada@library.test", displayName: "Ada (admin)", roles: ["admin"] },
  { uid: "u-librarian", token: "fake-token-librarian", email: "lin@library.test", displayName: "Lin (librarian)", roles: ["librarian"] },
  { uid: "u-member", token: "fake-token-member", email: "max@library.test", displayName: "Max (member)", roles: ["member"] },
];

export type VerifyResult =
  | { ok: true; user: AuthenticatedUser }
  | { ok: false; reason: string };

export function verifyUserToken(uid: unknown, token: unknown): VerifyResult {
  if (typeof uid !== "string" || typeof token !== "string" || !uid || !token) {
    return { ok: false, reason: "missing credentials" };
  }
  const account = FAKE_ACCOUNTS.find((a) => a.uid === uid);
  if (!account || account.token !== token) {
    return { ok: false, reason: "invalid token" };
  }
  const { token: _token, ...user } = account;
  return { ok: true, user };
}
