// The Loans page is still a mock (see src/app/loans/page.tsx). These tests
// cover only its current, client-side behaviour.

describe("Loans page (mock)", () => {
  it("shows the mock banner and mock loans", () => {
    cy.visitAs("librarian", "/loans");
    cy.get('[data-cy="mock-banner"]').should("be.visible");
    cy.get('[data-cy="loan-row"]').should("have.length", 3);
    cy.get('[data-cy="loan-row"]').first().should("contain", "Overdue");
  });

  it("checks out and returns a book in the browser only", () => {
    cy.visitAs("librarian", "/loans");
    cy.get('[data-cy="checkout-form"]').within(() => {
      cy.get('select[name="book"]').select("The Remains of the Day");
      cy.get('select[name="member"]').select("Tom Okafor");
      cy.contains("button", "Check out").click();
    });
    cy.get('[data-cy="loan-row"]').should("have.length", 4).last().should("contain", "On loan");
    cy.get('[data-cy="return-4"]').click();
    cy.get('[data-cy="loan-row"]').last().should("contain", "Returned");

    cy.reload();
    cy.get('[data-cy="loan-row"]').should("have.length", 3);
  });
});
