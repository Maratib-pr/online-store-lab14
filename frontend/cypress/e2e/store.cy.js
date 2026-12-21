describe("Online Store E2E", () => {
  it("loads products from the API and adds one to the cart", () => {
    cy.intercept("GET", "**/api/products", {
      statusCode: 200,
      body: [
        { id: 1, name: "Laptop", price: 800 },
        { id: 2, name: "Mouse", price: 20 },
      ],
    }).as("getProducts");

    cy.visit("http://localhost:5173");
    cy.wait("@getProducts");

    cy.contains("h3", "Laptop").should("be.visible");
    cy.get('[data-cy="add-to-cart-1"]').click();
  });
});