const express = require("express");
const cores = require("cors");
const products = require("./routes/productRoutes");

const app = express();

app.use(cores());
app.use(express.json);

app.use("/api/products", products);

module.exports = app;
