describe("Books page", () => {
  beforeEach(() => cy.resetDb());

  it("asks you to sign in when signed out", () => {
    cy.visit("/books");
    cy.get('[data-cy="books-error"]').should("contain", "not signed in");
  });

  it("shows a member the catalog without edit controls", () => {
    cy.visitAs("member", "/books");
    cy.get('[data-cy="book-row"]').should("have.length", 4);
    cy.get('[data-cy="add-book-form"]').should("not.exist");
    cy.get('[data-cy^="delete-"]').should("not.exist");
  });

  it("lets a librarian add and delete a book", () => {
    cy.visitAs("librarian", "/books");
    cy.get('[data-cy="book-row"]').should("have.length", 4);

    cy.get('[data-cy="add-book-form"]').within(() => {
      cy.get('input[name="title"]').type("Kindred");
      cy.get('input[name="author"]').type("Octavia E. Butler");
      cy.get('input[name="isbn"]').type("9780807083697");
      cy.get('input[name="totalCopies"]').clear().type("2");
      cy.contains("button", "Add book").click();
    });
    cy.get('[data-cy="book-row"]').should("have.length", 5).and("contain", "Kindred");

    cy.get('[data-cy="delete-b-005"]').click();
    cy.get('[data-cy="book-row"]').should("have.length", 4).and("not.contain", "Kindred");
  });

  it("shows the server's validation message", () => {
    cy.visitAs("librarian", "/books");
    cy.get('[data-cy="add-book-form"]').within(() => {
      cy.get('input[name="title"]').type("Bad ISBN");
      cy.get('input[name="author"]').type("Someone");
      cy.get('input[name="isbn"]').type("123");
      cy.contains("button", "Add book").click();
    });
    cy.get('[data-cy="books-error"]').should("contain", "isbn must be 13 digits");
  });
});
