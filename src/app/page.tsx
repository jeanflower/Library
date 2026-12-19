"use client";

import { FAKE_ACCOUNTS } from "@/lib/auth/fakeAuth";
import { setSession } from "@/lib/client/session";

export default function HomePage() {
  return (
    <>
      <h1>Library</h1>
      <p>Sign in as one of the fake accounts. Each has a different role.</p>
      <ul>
        {FAKE_ACCOUNTS.map((a) => (
          <li key={a.uid}>
            <button
              data-cy={`sign-in-${a.roles[0]}`}
              onClick={() => {
                setSession({ uid: a.uid, token: a.token, displayName: a.displayName });
                window.location.href = "/books";
              }}
            >
              Sign in as {a.displayName}
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
