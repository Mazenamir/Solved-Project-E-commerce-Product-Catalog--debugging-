const express = require("express");
const router = express.Router();
// add createProduct and getAllProducts functions here
const { createProduct , getAllProducts } = require("../controllers/productController");

router.post("/products", createProduct); //createProduct should be post intead of get
router.get("/products/all", getAllProducts);

module.exports = router;
