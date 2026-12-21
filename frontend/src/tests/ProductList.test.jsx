import { describe, test, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ProductList from "../ProductList";

const mockProducts = [
  { id: 1, name: "Laptop", price: 800 },
  { id: 2, name: "Mouse", price: 20 },
];

describe("ProductList Component", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  test("displays products received from API", async () => {
    fetch.mockResolvedValue({
      ok: true,
      json: async () => mockProducts,
    });

    const onAddToCart = vi.fn();
    render(<ProductList onAddToCart={onAddToCart} />);

    expect(screen.getByRole("status")).toHaveTextContent("Loading products");

    expect(
      await screen.findByRole("heading", { name: "Laptop" })
    ).toBeInTheDocument();
    expect(screen.getByText("Price: $800")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Mouse" })
    ).toBeInTheDocument();

    const user = userEvent.setup();
    await user.click(
      screen.getAllByRole("button", { name: "Add to Cart" })[0]
    );
    expect(onAddToCart).toHaveBeenCalledWith(mockProducts[0]);
  });

  test("displays error when API request fails", async () => {
    fetch.mockResolvedValue({
      ok: false,
    });

    render(<ProductList onAddToCart={() => {}} />);

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Unable to load products."
    );
  });
});