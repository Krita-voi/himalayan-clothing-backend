const express = require("express");
const router = express.Router();
const products = require("../data/products.json");

router.get("/", (req, res) => {
  res.json(products);
});

router.get("/category/:categoryName", (req, res) => {
  const category = req.param.categoryName;
  const filterdProducts = products.filter((item) => item.category === category);
  res.json(filterdProducts);
});

router.get("/:id", (res, req) => {
  const productsId = req.perem.id;
  const item = products.find((p) => p.id === productsId);
  res.json(item);
});

module.exports = router;
