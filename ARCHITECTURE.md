# Architecture

## Request flow

```
Page (src/app/<page>/page.tsx)
  └─ postApi(route, body)                src/lib/client/apiClient.ts
       POST /api/<route>  { ...body, userData: { uid, token } }
         └─ route.ts                     src/app/api/<route>/route.ts
              └─ sharedApi(req, action, nextStep)   src/lib/api/sharedApi.ts
                   1. parse JSON body
                   2. verifyUserToken(uid, token)  → 401 if invalid
                   3. isPermitted(roles, action)   → 403 if not allowed
                   4. nextStep({ user, body })
                        └─ getDBInstance()         src/lib/data/getDBInstance.ts
                             ├─ MemoryDB   (LOCAL_TEST_DATA=true)
                             └─ RemoteDB   (otherwise; not built yet)
```

## Layers and where they live

| Path | Responsibility |
|------|----------------|
| `src/lib/interfaces/dataTypes.ts` | Domain types shared by UI and API. The single source of truth for entity shapes. |
| `src/lib/client/` | Browser side: the fake session and `postApi`, the only way pages call the API. |
| `src/app/api/<route>/route.ts` | Thin HTTP adapters: validate input, call the DB façade, return an outcome. |
| `src/lib/api/sharedApi.ts` | Authentication, authorisation and error handling for every route. |
| `src/lib/api/apiContract.ts` | Response envelope (`{ ok: true, result }` or `{ ok: false, error: { code, message } }`) and error codes. |
| `src/lib/auth/fakeAuth.ts` | Identity: turns `{ uid, token }` into a user with roles. Fake for now. |
| `src/lib/auth/rbacPolicy.ts` | Which roles may perform which `ActionType`. |
| `src/lib/data/dbInterface.ts` | `DBInterface`, the storage façade. Methods return `DBResult<T>`, never throw for expected failures. |
| `src/lib/data/memoryDB.ts`, `seedData.ts` | In-memory implementation and its seed data, for dev, unit tests and Cypress. |
| `src/lib/data/remoteDB.ts` | Placeholder for the cloud database implementation. |

## Conventions

- **Routes** are named `verbNoun` (`getBooks`, `addBook`, `deleteBook`) and accept `POST` with a JSON body.
- **Every route goes through `sharedApi`** with the `ActionType` that matches what it does: reads use a `Read*` action, changes use a `Mutate*` action. Routes never check role names themselves.
- **Every response uses the envelope** from `apiContract.ts`. Routes return `{ result }` or `{ errorCode, message }` and `sharedApi` builds the HTTP response.
- **Internal errors are logged on the server** and the client gets a generic `"Internal error"`. Validation errors return a specific message with `BAD_REQUEST`.
- **Routes only reach storage through `getDBInstance()`**, never by importing `MemoryDB` or `RemoteDB`.
- **Ids are strings** with a type prefix (`b-001`, `m-001`). Entities refer to each other by id, not by name.
- **Field names are camelCase** and match `dataTypes.ts` everywhere: in the API, in storage and in the UI.
- **New entity types** are added to `dataTypes.ts`, `DBInterface`, `MemoryDB` (with seed data) and `RemoteDB` (stub) together.

## Tests

| Kind | Where | What it should prove |
|------|-------|----------------------|
| Unit | `src/lib/**/*.test.ts` | Pure logic: the contract, auth, RBAC policy, MemoryDB behaviour. |
| Route | `src/app/api/<route>/route.test.ts` | The happy path, input validation, **and that unauthenticated (401) and unauthorised (403) callers are refused**. |
| Cypress UI | `cypress/e2e/*.cy.ts` | User flows in the browser, for each role that sees something different. |
| Cypress API | `cypress/e2e/apiAuth.cy.ts` | The running server enforces auth and roles, whatever the UI shows or hides. |

Hiding a button in the UI is not access control. The server must refuse the
request, and a test must prove it does.
