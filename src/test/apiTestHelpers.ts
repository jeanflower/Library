// Helpers for calling route handlers directly in unit tests.

import { NextRequest } from "next/server";
import { FAKE_ACCOUNTS } from "@/lib/auth/fakeAuth";
import type { Role } from "@/lib/auth/rbacPolicy";

export function userDataFor(role: Role): { uid: string; token: string } {
  const account = FAKE_ACCOUNTS.find((a) => a.roles.includes(role));
  if (!account) throw new Error(`no fake account with role ${role}`);
  return { uid: account.uid, token: account.token };
}

export function postRequest(route: string, body: unknown): NextRequest {
  return new NextRequest(`http://localhost/api/${route}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
}
