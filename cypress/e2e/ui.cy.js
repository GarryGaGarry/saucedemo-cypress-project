describe("Saucedemo: UI Flow & Network Interception", () => {
  it("Task 1 & 2: Should complete UI flow and validate analytics network request", () => {
    cy.intercept("POST", "**/api/unique-events/submit*").as("analyticsRequest");

    cy.login(Cypress.env("username"), Cypress.env("password"));

    cy.get("@analyticsRequest").then((interception) => {
      expect(
        interception.response,
        "Network response should be captured and not be null",
      ).to.not.be.null;
      expect(
        interception.request.query,
        'Request query parameters must include "universe" key',
      ).to.have.property("universe");
      expect(
        interception.request.query,
        'Request query parameters must include "token" key',
      ).to.have.property("token");
      expect(
        interception.request.query.universe,
        'The "universe" parameter value must match the expected placeholder "UNIVERSE"',
      ).to.eq("UNIVERSE");
    });

    cy.addBackpackToCart().should("be.visible").and("have.text", "1");
  });
});
