describe("Reqres.in: API Validation (Task 3)", () => {
  const apiUrl = Cypress.env("reqresApiUrl");
  const apiKey = Cypress.env("reqresApiKey");

  it("Should successfully GET users from page 2 and validate data schema", () => {
    cy.request({
      method: "GET",
      url: `${apiUrl}/users`,
      qs: { page: 2 },
      headers: {
        "x-api-key": apiKey,
      },
    }).then(({ status, body }) => {
      expect(status, "API should return 200 OK status").to.eq(200);

      expect(body, 'Response body should have a "data" property').to.have.property("data");
      expect(body.data, '"data" property must be an array').to.be.an("array");
      expect(body.data.length, '"data" array must contain at least one user record').to.be.at.least(1);

      const [firstUser] = body.data;
      expect(firstUser, "User record must contain all required identity keys")
        .to.include.all.keys("id", "email", "first_name", "last_name", "avatar");
      expect(firstUser.id, "User ID must be formatted as a number").to.be.a("number");
      expect(firstUser.email, 'User Email must contain valid "@" symbol')
        .to.be.a("string")
        .and.to.include("@");
    });
  });
});
