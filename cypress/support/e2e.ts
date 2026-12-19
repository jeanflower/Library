// Shared Cypress commands. Tests reset the in-memory database before each
// test, and sign in by writing the fake session into localStorage.

type Role = "admin" | "librarian" | "member";

const ACCOUNTS: Record<Role, { uid: string; token: string; displayName: string }> = {
  admin: { uid: "u-admin", token: "fake-token-admin", displayName: "Ada (admin)" },
  librarian: { uid: "u-librarian", token: "fake-token-librarian", displayName: "Lin (librarian)" },
  member: { uid: "u-member", token: "fake-token-member", displayName: "Max (member)" },
};

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Cypress {
    interface Chainable {
      resetDb(): Chainable<void>;
      visitAs(role: Role, path: string): Chainable<void>;
      apiAs(role: Role | null, route: string, body?: Record<string, unknown>): Chainable<Response<any>>;
    }
  }
}

Cypress.Commands.add("resetDb", () => {
  cy.request("POST", "/api/testSupport/reset");
});

Cypress.Commands.add("visitAs", (role: Role, path: string) => {
  cy.visit(path, {
    onBeforeLoad(win) {
      win.localStorage.setItem("library.session", JSON.stringify(ACCOUNTS[role]));
    },
  });
});

Cypress.Commands.add("apiAs", (role: Role | null, route: string, body: Record<string, unknown> = {}) => {
  const userData = role ? { uid: ACCOUNTS[role].uid, token: ACCOUNTS[role].token } : undefined;
  return cy.request({
    method: "POST",
    url: `/api/${route}`,
    body: { ...body, userData },
    failOnStatusCode: false,
  });
});

export {};
