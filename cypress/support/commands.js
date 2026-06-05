import { LOGIN_PAGE, INVENTORY_PAGE } from "./selectors";

Cypress.Commands.add("login", (username, password) => {
  Cypress.log({
    name: "login",
    message: `Logging in as ${username}`,
  });

  cy.visit("/");

  cy.get(LOGIN_PAGE.usernameInput).should("be.visible").type(username);
  cy.get(LOGIN_PAGE.passwordInput).type(password, { log: false });
  cy.get(LOGIN_PAGE.loginButton).click();

  cy.url().should("include", "/inventory.html");
});

Cypress.Commands.add("addBackpackToCart", () => {
  Cypress.log({
    name: "inventory",
    message: "Adding Sauce Labs Backpack to cart",
  });

  cy.get(INVENTORY_PAGE.backpackAddToCartBtn).should("be.visible").click();

  return cy.get(INVENTORY_PAGE.cartBadge);
});
