// Author: Nguyen Phuoc Loi - 24810117. 
// Bai 5: viet lai TC-LG-02 (REQ-01, E001) bang Cypress.
describe("Login", () => {
  it("TC-LG-02: customer01 / minibank01 (sai chu hoa) -> E001", () => {
    cy.visit("MiniBank.html");
    cy.get("#u").type("customer01");
    cy.get("#p").type("minibank01");
    cy.contains("button", "Log in").click();
    cy.get("#err-login").should("have.text", "E001: Incorrect username or password.");
  });
});
