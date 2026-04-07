const express = require("express");
const router = express.Router();
const fs = require("fs");

const FILE_PATH = "./products.json";

// helper to read data
function readData() {
  const data = fs.readFileSync(FILE_PATH);
  return JSON.parse(data);
}

// helper to write data
function writeData(data) {
  fs.writeFileSync(FILE_PATH, JSON.stringify(data, null, 2));
}

/*
1️⃣ GET all products
*/
router.get("/", (req, res) => {
  try {
    const products = readData();
    res.status(200).json(products);
  } catch (err) {
    res.status(500).json({ message: "Error reading data" });
  }
});

/*
2️⃣ ADD new product
*/
router.post("/", (req, res) => {
  const { product_id, name, price, quantity, image } = req.body;

  // validation
  if (!product_id || !name || !price || !quantity || !image) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const products = readData();

  // check duplicate
  const exists = products.find(p => p.product_id === product_id);
  if (exists) {
    return res.status(400).json({ message: "Product ID already exists" });
  }

  const newProduct = { product_id, name, price, quantity, image };
  products.push(newProduct);

  writeData(products);

  res.status(201).json({ message: "Product added", product: newProduct });
});

/*
3️⃣ UPDATE product
*/
router.put("/:id", (req, res) => {
  const productId = req.params.id;
  const { name, price, quantity, image } = req.body;

  let products = readData();

  const index = products.findIndex(p => p.product_id == productId);

  if (index === -1) {
    return res.status(404).json({ message: "Product not found" });
  }

  // update fields
  products[index] = {
    ...products[index],
    name,
    price,
    quantity,
    image
  };

  writeData(products);

  res.status(200).json({ message: "Product updated", product: products[index] });
});

/*
4️⃣ DELETE product
*/
router.delete("/:id", (req, res) => {
  const productId = req.params.id;

  let products = readData();

  const newProducts = products.filter(p => p.product_id != productId);

  if (products.length === newProducts.length) {
    return res.status(404).json({ message: "Product not found" });
  }

  writeData(newProducts);

  res.status(200).json({ message: "Product deleted" });
});

module.exports = router;