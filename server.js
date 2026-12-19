const express = require('express');
const app = express();
const PORT = 3000;

// This allows us to receive JSON
app.use(express.json());

// IN-MEMORY STORAGE - just an array, no database
let products = [
  { id: 1, name: "Laptop", price: 500000, description: "HP Laptop" },
  { id: 2, name: "Phone", price: 200000, description: "Redmi 15C" }
];
let nextId = 3;

// 1. CREATE a product - POST /products
app.post('/products', (req, res) => {
  const { name, price, description } = req.body;
  if (!name || !price) {
    return res.status(400).json({ message: "Name and price are required" });
  }
  const newProduct = { id: nextId++, name, price, description };
  products.push(newProduct);
  res.status(201).json(newProduct);
});

// 2. GET ALL products - GET /products
app.get('/products', (req, res) => {
  res.json(products);
});

// 3. GET ONE product by ID - GET /products/:id
app.get('/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) return res.status(404).json({ message: "Product not found" });
  res.json(product);
});

// 4. UPDATE a product - PUT /products/:id
app.put('/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) return res.status(404).json({ message: "Product not found" });

  const { name, price, description } = req.body;
  if (name) product.name = name;
  if (price) product.price = price;
  if (description) product.description = description;

  res.json(product);
});

// 5. DELETE a product - DELETE /products/:id
app.delete('/products/:id', (req, res) => {
  const index = products.findIndex(p => p.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ message: "Product not found" });

  const deleted = products.splice(index, 1);
  res.json({ message: "Product deleted", product: deleted[0] });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});