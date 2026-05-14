const express = require("express");
const {
  getProducts,
  addProduct,
  getProductById,
  getInStockProducts,
  updateProduct,
  deleteProduct,
} = require("../controllers/product.controller");
const router = express.Router();

// get all items
router.get("/", getProducts);

// Add Item
router.post("/", addProduct);

// Update Item
router.put("/update/:id", updateProduct);

// // Delete Item
router.delete("/delete/:id", deleteProduct);

// get by id or name
router.get("/:type/:value", getProductById);

// get by in Stock
router.get("/inStock", getInStockProducts);

module.exports = router;
