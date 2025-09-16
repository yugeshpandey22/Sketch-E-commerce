const express = require("express");
const multer = require("multer");
const Product = require("../models/product-model");

const router = express.Router();

// ✅ Multer memory storage
const storage = multer.memoryStorage();
const upload = multer({ storage });

router.post("/create", upload.single("image"), async (req, res) => {
  try {
    console.log("📥 Received Body:", req.body);
    console.log("📷 Received File:", req.file ? req.file.originalname : "No file received");

    // ✅ Check required fields
    if (!req.body.name || !req.body.price) {
      return res.status(400).json({
        success: false,
        message: "❌ Name and price are required!",
      });
    }

    const { name, price, discount, bgcolor, panelcolor, textcolor } = req.body;

    // ✅ Product create
    const newProduct = new Product({
      image: req.file ? req.file.buffer : null, // Buffer se save karega
      name,
      price,
      discount,
      bgcolor,
      panelcolor,
      textcolor,
    });

    await newProduct.save();

    res.status(201).json({
      success: true,
      message: "✅ Product created successfully!",
      product: newProduct,
    });
  } catch (err) {
    console.error("❌ Error creating product:", err.message);
    res.status(500).json({
      success: false,
      message: "❌ Failed to create product",
      error: err.message, // ✅ Ye return karega exact reason
    });
  }
});

module.exports = router;
