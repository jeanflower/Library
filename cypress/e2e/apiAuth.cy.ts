// Calls the API directly, the way an attacker could, to prove the server
// enforces auth and roles whatever the UI shows.

describe("API auth and roles", () => {
  beforeEach(() => cy.resetDb());

  it("rejects calls with no credentials", () => {
    cy.apiAs(null, "getBooks").then((res) => {
      expect(res.status).to.eq(401);
      expect(res.body.error.code).to.eq("UNAUTHENTICATED");
    });
  });

  it("rejects a forged token", () => {
    cy.request({
      method: "POST",
      url: "/api/getBooks",
      body: { userData: { uid: "u-admin", token: "fake-token-member" } },
      failOnStatusCode: false,
    }).its("status").should("eq", 401);
  });

  it("lets a member read books but not add them", () => {
    cy.apiAs("member", "getBooks").its("status").should("eq", 200);
    cy.apiAs("member", "addBook", {
      book: { title: "Kindred", author: "Octavia E. Butler", isbn: "9780807083697", totalCopies: 1 },
    }).its("status").should("eq", 403);
  });

  it("hides the member list from members", () => {
    cy.apiAs("member", "getMembers").its("status").should("eq", 403);
    cy.apiAs("librarian", "getMembers").its("status").should("eq", 200);
  });
});
