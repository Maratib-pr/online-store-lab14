const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const products = [
  { id: 1, name: "Laptop", price: 800 },
  { id: 2, name: "Mouse", price: 20 },
  { id: 3, name: "Keyboard", price: 40 },
  { id: 4, name: "Monitor", price: 200 },
];

app.get("/", (req, res) => {
  res.send("Backend API is running.");
});

app.get("/api/products", (req, res) => {
  res.status(200).json(products);
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
