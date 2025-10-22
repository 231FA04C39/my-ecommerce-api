const express = require('express');
const router = express.Router();

let products = [
  { id: 1, name: "Laptop", price: 50000 },
  { id: 2, name: "Smartphone", price: 20000 }
];

router.get('/', (req, res) => {
  res.json({ success: true, data: products });
});

router.post('/', (req, res) => {
  const newProduct = req.body;
  if (!newProduct.name || !newProduct.price) {
    return res.status(400).json({ success: false, message: "Name and price are required" });
  }
  newProduct.id = products.length + 1;
  products.push(newProduct);
  res.status(201).json({ success: true, data: newProduct });
});

module.exports = router;
