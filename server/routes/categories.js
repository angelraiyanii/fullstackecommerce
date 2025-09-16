const express = require("express");
const multer = require("multer");
const Category = require("../models/category");
const router = express.Router();

// Multer setup for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage: storage });

// ✅ Fix: `upload.array("CategoryImage", 5)`
router.post("/categories", upload.array("CategoryImage", 5), async (req, res) => {
  try {
    const { name, color } = req.body;
    const images = req.files.map((file) => file.path); // ✅ Save file paths

    if (!name || !color || images.length === 0) {
      return res.status(400).json({ message: "All fields are required!" });
    }

    const newCategory = new Category({ name, color, images });
    await newCategory.save();

    res.status(201).json({ message: "Category uploaded successfully!", category: newCategory });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// ✅ Fix: Correct GET Route
router.get("/categories", async (req, res) => {
  try {
    const categories = await Category.find();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

router.put("/categories/:id", upload.single("image"), async (req, res) => {
  try {
    const { name, color } = req.body;
    let updateData = { name, color };

    if (req.file) {
      updateData.images = [`uploads/${req.file.filename}`]; // Update image if a new one is uploaded
    }

    const updatedCategory = await Category.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    if (!updatedCategory) {
      return res.status(404).json({ message: "Category not found" });
    }

    res.json(updatedCategory);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
});


router.delete("/categories/:id", async (req, res) => {
  try {
    const deletedCategory = await Category.findByIdAndDelete(req.params.id);
    if (!deletedCategory) return res.status(404).json({ message: "Category not found" });

    res.json({ message: "Category deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting category", error });
  }
});

router.get("/categories/:id", async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) return res.status(404).send("Category not found");
    res.json(category);
  } catch (error) {
    res.status(500).send("Server Error");
  }
});

module.exports = router;
