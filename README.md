# Library exercise

A small Next.js app for a lending library. It is a teaching example: its
layering (API routes, an auth and role-check wrapper, a database façade with an
in-memory implementation, and tests at each level) follows the same patterns as
a larger production codebase.

Some of the app is real and some is not yet:

| Area | State |
|------|-------|
| Books page and `getBooks` / `addBook` / `deleteBook` API | Built, with unit and Cypress tests |
| `getMembers` API | Built, with tests; no page yet |
| Loans page | **Mock only.** Hard-coded data in the component; no API or storage |
| Cloud database (`RemoteDB`) | Stub; every method returns "not implemented" |
| Sign-in | Fake: three fixed accounts with fixed tokens (see `src/lib/auth/fakeAuth.ts`) |

See [ARCHITECTURE.md](ARCHITECTURE.md) for how the layers fit together.

## Setup

You need Node.js 20 or later, npm, and git.

```sh
git clone https://github.com/jeanflower/Library.git
cd Library
npm install          # also downloads the Cypress binary, which takes a few minutes
```

## Running it

```sh
npm run dev          # http://localhost:3100, using the in-memory database
```

Open http://localhost:3100 and sign in as one of the fake accounts:

| Account | Role | Can |
|---------|------|-----|
| Ada | admin | everything |
| Lin | librarian | read and change the catalog, see members |
| Max | member | read the catalog |

## Tests

```sh
npm test             # vitest unit and route tests
npm run typecheck    # TypeScript
npm run e2e          # starts the dev server, then runs Cypress headless
npm run cypress:open # Cypress UI (run `npm run dev` in another terminal first)
```

`next dev` reads `LOCAL_TEST_DATA=true` from `.env.development`, so the app and
Cypress always use the in-memory database. Each Cypress test resets it to the
seed data through `/api/testSupport/reset`.

## Before the interview

Please:

1. Clone the repo and run `npm install`.
2. Get `npm test` and `npm run e2e` passing on your machine.
3. Start the app and click around as each of the three accounts.
4. Read the code and `ARCHITECTURE.md` as much as you like.

In the interview you'll share your screen, and we'll go through the code
together and talk about how you would extend it. If you use an AI coding
assistant you're welcome to use it, but you don't need one.
