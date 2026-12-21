import { useState } from "react";
import ProductList from "./ProductList";

export default function App() {
  const [cart, setCart] = useState([]);

  const handleAddToCart = (product) => {
    setCart((prev) => [...prev, product]);
  };

  return (
    <main>
      <h1>Online Store</h1>
      <p>Cart items: {cart.length}</p>
      <ProductList onAddToCart={handleAddToCart} />
    </main>
  );
}