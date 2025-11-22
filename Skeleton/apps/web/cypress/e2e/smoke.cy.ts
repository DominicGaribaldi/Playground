describe("homepage", () => {
  it("loads featured assets", () => {
    cy.visit("/");
    cy.contains("Creative Assets");
  });
});
