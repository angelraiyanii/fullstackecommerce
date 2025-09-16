const express = require("express");
const multer = require("multer");
const path = require("path");
const mongoose = require("mongoose");  // ✅ FIXED: Added mongoose import
const { connectDB } = require("../db"); 
const router = express.Router();
const Product = require("../models/products"); 

connectDB();

// Multer Storage Configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); 
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname)); 
  }
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = ["image/jpeg", "image/png", "image/jpg"];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Only .jpg, .jpeg, and .png files are allowed!"), false);
  }
};

const upload = multer({ storage, fileFilter });

// ✅ Product Upload Route
router.post("/", upload.array("productImages", 5), async (req, res) => {
  try {
    console.log("📌 Request Received:", req.body);
    console.log("📸 Uploaded Files:", req.files);

    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ success: false, message: "Product image is required" });
    }

    const { productName, productDesc, regularPrice, discountPrice, productStock, brand, category, rating, isFeatured } = req.body;

    if (!productName || !category) {
      return res.status(400).json({ success: false, message: "Product Name and Category are required!" });
    }

    const productImages = req.files.map(file => file.filename);

    const newProduct = new Product({
      productName,
      productDesc: productDesc || "",
      regularPrice: isNaN(parseFloat(regularPrice)) ? 0 : parseFloat(regularPrice),
      discountPrice: isNaN(parseFloat(discountPrice)) ? 0 : parseFloat(discountPrice),
      productStock: isNaN(parseInt(productStock)) ? 0 : parseInt(productStock),
      brand: brand || "Unknown",
      category,
      rating: isNaN(parseFloat(rating)) ? 0 : parseFloat(rating),
      isFeatured: isFeatured === "true",
      productImages,
      createdAt: new Date()
    });

    console.log("📝 Final Product Data:", newProduct);

    const savedProduct = await newProduct.save();
    console.log("✅ Product Saved to Database:", savedProduct);

    res.status(201).json({ success: true, message: "Product added successfully!", product: savedProduct });

  } catch (error) {
    console.error("❌ Error adding product:", error);
    res.status(500).json({ success: false, message: "Internal Server Error", error: error.message });
  }
});

// ✅ Fetch All Products
router.get("/", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    console.error("❌ Error fetching products:", error);
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
});

// ✅ Fetch Single Product by ID
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    console.log("🔍 Fetching product with ID:", id);

    if (!mongoose.Types.ObjectId.isValid(id)) {
      console.error("❌ Invalid product ID format");
      return res.status(400).json({ message: "Invalid product ID format" });
    }

    const product = await Product.findById(id);
    if (!product) {
      console.warn("⚠️ Product not found in database");
      return res.status(404).json({ message: "Product not found" });
    }

    console.log("✅ Product found:", product);
    res.json(product);
  } catch (error) {
    console.error("❌ Error fetching product:", error);
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
});

// ✅ Delete Product
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid product ID" });
    }

    const deletedProduct = await Product.findByIdAndDelete(id);
    if (!deletedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({ message: "Product deleted successfully" });
  } catch (error) {
    console.error("❌ Error deleting product:", error);
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
});

router.get("/category/:category", async (req, res) => {
  try {
      const category = req.params.category;
      console.log(`🔹 Fetching products for category: ${category}`);

      // Find products by category (Ensure your DB has 'category' field)
      const products = await Product.find({ category });

      if (!products.length) {
          return res.status(404).json({ message: "No products found for this category" });
      }

      res.json(products);
  } catch (error) {
      console.error("❌ Error fetching category products:", error);
      res.status(500).json({ message: "Server error" });
  }
});

router.put("/:id", upload.single("productImage"), async (req, res) => {
  try {
      const { id } = req.params;

      if (!mongoose.Types.ObjectId.isValid(id)) {
          return res.status(400).json({ message: "Invalid product ID" });
      }

      const updateData = req.body;

      // If a new file is uploaded, update the image
      if (req.file) {
          updateData.productImages = [req.file.filename];
      }

      const updatedProduct = await Product.findByIdAndUpdate(id, updateData, { new: true });

      if (!updatedProduct) {
          return res.status(404).json({ message: "Product not found" });
      }

      res.json({ message: "Product updated successfully", product: updatedProduct });

  } catch (error) {
      console.error("❌ Error updating product:", error);
      res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
});


module.exports = router;
