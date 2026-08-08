const express = require("express");
const router = express.Router();

const categories = [
  { id: 1, name: "Tees", slug: "tees" },
  { id: 2, name: "Top Wear", slug: "top-wear" },
  { id: 3, name: "Bottom Wear", slug: "bottom-wear" },
  { id: 4, name: "Accessories", slug: "accessories" },
];

router.get("/", (req, res) => {
  res.json(categories);
});

module.exports = router;
