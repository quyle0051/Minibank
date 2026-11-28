// Author: Nguyen Huy Hoang - 24810110
describe("Login", () => {
  it("TC-LG-01: C01 logs in -> Accounts", () => {
    cy.visit("MiniBank.html");
    cy.get("#u").type("customer01");
    cy.get("#p").type("MiniBank01");
    cy.contains("button", "Log in").click();
    cy.contains("h1", "Accounts").should("be.visible");
  });
});
