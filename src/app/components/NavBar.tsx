"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { clearSession, getSession, type Session } from "@/lib/client/session";

export function NavBar() {
  const [session, setSessionState] = useState<Session | null>(null);
  useEffect(() => setSessionState(getSession()), []);

  return (
    <nav>
      <Link href="/">Home</Link>
      <Link href="/books">Books</Link>
      <Link href="/loans">Loans</Link>
      <span className="who" data-cy="nav-user">
        {session ? (
          <>
            {session.displayName}{" "}
            <button
              data-cy="sign-out"
              onClick={() => {
                clearSession();
                window.location.href = "/";
              }}
            >
              Sign out
            </button>
          </>
        ) : (
          "Not signed in"
        )}
      </span>
    </nav>
  );
}
