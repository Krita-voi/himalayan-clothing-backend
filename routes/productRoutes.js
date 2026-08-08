const express = require("express");
const fs = require("fs");
const path = require("path");
const router = express.Router();

const dataPath = path.join(__dirname, "../data/products.json");

function readProducts() {
  const raw = fs.readFileSync(dataPath, "utf-8");
  return JSON.parse(raw);
}

function writeProducts(products) {
  fs.writeFileSync(dataPath, JSON.stringify(products, null, 2));
}

// GET /api/products
router.get("/", (req, res) => {
  const { category, q } = req.query;
  let result = readProducts();

  if (category) {
    result = result.filter((item) => item.category === category);
  }
  if (q) {
    const term = q.toLowerCase();
    result = result.filter((item) => item.name.toLowerCase().includes(term));
  }

  res.json(result);
});

// GET Method for /api/products/category/:categoryName
router.get("/category/:categoryName", (req, res) => {
  const { categoryName } = req.params;
  const products = readProducts();
  const filteredProducts = products.filter((item) => item.category === categoryName);
  res.json(filteredProducts);
});

// GET /api/products/:id
router.get("/:id", (req, res) => {
  const { id } = req.params;
  const products = readProducts();
  const item = products.find((p) => p.id === id);
  if (!item) {
    return res.status(404).json({ error: "Product not found" });
  }
  res.json(item);
});

// POST /api/products  (admin: create)
router.post("/", (req, res) => {
  const { name, category, price, image } = req.body;

  if (!name || !category || price === undefined) {
    return res.status(400).json({ error: "name, category and price are required" });
  }

  const products = readProducts();
  const nextId = String(
    products.reduce((max, p) => Math.max(max, Number(p.id) || 0), 0) + 1
  );

  const newProduct = { id: nextId, name, category, price: Number(price), image: image || "" };
  products.push(newProduct);
  writeProducts(products);

  res.status(201).json(newProduct);
});

// PUT /api/products/:id  (admin: update)
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const products = readProducts();
  const index = products.findIndex((p) => p.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Product not found" });
  }

  const { name, category, price, image } = req.body;
  products[index] = {
    ...products[index],
    ...(name !== undefined && { name }),
    ...(category !== undefined && { category }),
    ...(price !== undefined && { price: Number(price) }),
    ...(image !== undefined && { image }),
  };
  writeProducts(products);

  res.json(products[index]);
});

// DELETE /api/products/:id  (admin: delete)
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  const products = readProducts();
  const index = products.findIndex((p) => p.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Product not found" });
  }

  const [removed] = products.splice(index, 1);
  writeProducts(products);

  res.json(removed);
});

module.exports = router;