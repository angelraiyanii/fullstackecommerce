const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema({
  productName: { type: String, required: true },
  productDesc: { type: String, required: true },
  brand: { type: String, required: true },
  category: { type: String, required: true },
  regularPrice: { type: Number, required: true },
  discountPrice: { type: Number, required: true },
  productStock: { type: Number, required: true },
  rating: { type: Number, required: true },
  isFeatured: { type: Boolean, default: false },
  productImages: { type: [String], required: true } // ✅ Fixed: Use array for multiple images
});



const ProductModel = mongoose.model("Product", ProductSchema);
module.exports = ProductModel;
