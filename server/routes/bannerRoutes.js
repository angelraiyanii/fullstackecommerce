const express = require("express");
const multer = require("multer");
const path = require("path"); // Add this import
const fs = require("fs"); // Add this import
const Banner = require("../models/Banner");
const router = express.Router();

// Create uploads directory if it doesn't exist
const uploadDir = path.join(__dirname, "../uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Multer storage setup for image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

// Route to fetch banners
router.get("/", async (req, res) => {
  try {
    const banners = await Banner.find();
    res.json(banners);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch banners" });
  }
});

// Route to add a new banner
router.post("/", upload.single("image"), async (req, res) => {
  try {
    const newBanner = new Banner({ imageUrl: `/uploads/${req.file.filename}` });
    await newBanner.save();
    res.status(201).json({ message: "Banner uploaded successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to upload banner" });
  }
});

// Route to delete a banner
router.delete("/:id", async (req, res) => {
  try {
    await Banner.findByIdAndDelete(req.params.id);
    res.json({ message: "Banner deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete banner" });
  }
});

// Get a single banner
router.get("/:id", async (req, res) => {
  try {
    const banner = await Banner.findById(req.params.id);
    if (!banner) {
      return res.status(404).json({ message: "Banner not found" });
    }
    res.json(banner);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update a banner
router.put("/:id", upload.single("image"), async (req, res) => { // Changed "banner" to "image"
  try {
    const banner = await Banner.findById(req.params.id);
    if (!banner) {
      return res.status(404).json({ message: "Banner not found" });
    }
    
    // If a new file is uploaded, update the imageUrl
    if (req.file) {
      // Delete old image file if it exists
      if (banner.imageUrl) {
        const oldFilePath = path.join(__dirname, "..", banner.imageUrl);
        if (fs.existsSync(oldFilePath)) {
          fs.unlinkSync(oldFilePath);
        }
      }
      
      // Update with new image URL - Fixed path to match what we use in POST
      banner.imageUrl = `/uploads/${req.file.filename}`;
    }
    
    const updatedBanner = await banner.save();
    res.json(updatedBanner);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;