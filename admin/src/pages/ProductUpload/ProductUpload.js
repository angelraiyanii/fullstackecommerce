import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom"; // ✅ Import useNavigate
import { TextField, Button, Box, Typography, MenuItem, Rating } from "@mui/material";


const ProductUpload = () => {
  const navigate = useNavigate(); // ✅ Initialize navigate
  const [productName, setProductName] = useState("");
  const [productDesc, setProductDesc] = useState("");
  const [regularPrice, setRegularPrice] = useState("");
  const [discountPrice, setDiscountPrice] = useState("");
  const [productStock, setProductStock] = useState("");
  const [brand, setBrand] = useState("");
  const [category, setCategory] = useState("");
  const [categories, setCategories] = useState([]);
  const [rating, setRating] = useState(0);
  const [isFeatured, setIsFeatured] = useState("No");
  const [loading, setLoading] = useState(false);
  const [imageUrl, setImageUrl] = useState("");
  const [images, setImages] = useState([]);


  const apiUrl = process.env.REACT_APP_API_URL || "http://localhost:5000/api/";
  console.log(apiUrl);
  useEffect(() => {
    setCategories([]); // Clear old data
    axios.get(`${apiUrl}/categories`)
      .then((res) => {
        console.log("Categories API Response:", res.data);
        setCategories(res.data);
      })
      .catch((err) => console.error("Error fetching categories:", err));
  }, []);
 
 
 


  const handleAddImage = () => {
    if (imageUrl.trim()) {
      setImages([...images, imageUrl]);
      setImageUrl("");
    }
  };


  const urlToFile = async (url, filename, mimeType) => {
    const response = await fetch(url);
    const buffer = await response.arrayBuffer();
    return new File([buffer], filename, { type: mimeType });
  };


  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);


    if (images.length === 0) {
      alert("Please add at least one product image.");
      setLoading(false);
      return;
    }


    const formData = new FormData();
    formData.append("productName", productName);
    formData.append("productDesc", productDesc);
    formData.append("regularPrice", regularPrice);
    formData.append("discountPrice", discountPrice);
    formData.append("productStock", productStock);
    formData.append("brand", brand);
    formData.append("category", category);
    formData.append("rating", rating);
    formData.append("isFeatured", isFeatured);


    for (let i = 0; i < images.length; i++) {
      const file = await urlToFile(images[i], `image${i}.jpg`, "image/jpeg");
      formData.append("productImages", file);
    }


    try {
      await axios.post(`${apiUrl}/products`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });


      alert("Product uploaded successfully!");


      // ✅ Redirect to product list page after success
      navigate("/products");


    } catch (error) {
      console.error("Error uploading product:", error.response?.data || error.message);
      alert(error.response?.data?.message || "Error uploading product");
    }
    setLoading(false);
  };


  return (
    <div className="right-content w-100">
      <div className="card shadow border-0 w-100 p-4">
        <Typography variant="h6" gutterBottom>Upload Product Details</Typography>
        <form onSubmit={handleFormSubmit}>
          <Box sx={{ mb: 2 }}>
            <TextField label="Product Name" variant="outlined" fullWidth value={productName} onChange={(e) => setProductName(e.target.value)} required />
          </Box>
          <Box sx={{ mb: 2 }}>
            <TextField label="Product Description" variant="outlined" multiline rows={4} fullWidth value={productDesc} onChange={(e) => setProductDesc(e.target.value)} required />
          </Box>
          <Box sx={{ mb: 2 }}>
            <TextField label="Brand" variant="outlined" fullWidth value={brand} onChange={(e) => setBrand(e.target.value)} required />
          </Box>
          <Box sx={{ mb: 2 }}>
          <TextField select label="Category" variant="outlined" fullWidth value={category} onChange={(e) => setCategory(e.target.value)} required>
  {categories.length > 0 ? (
    categories.map((cat) => (
      <MenuItem key={cat._id} value={cat.name}>{cat.name}</MenuItem>
    ))
  ) : (
    <MenuItem disabled>No Categories Available</MenuItem>
  )}
</TextField>


          </Box>
          <Box sx={{ mb: 2 }}>
            <TextField label="Stock Quantity" type="number" variant="outlined" fullWidth value={productStock} onChange={(e) => setProductStock(e.target.value)} required />
          </Box>
          <Box sx={{ mb: 2 }}>
            <TextField label="Regular Price" type="number" variant="outlined" fullWidth value={regularPrice} onChange={(e) => setRegularPrice(e.target.value)} required />
          </Box>
          <Box sx={{ mb: 2 }}>
            <TextField label="Discount Price" type="number" variant="outlined" fullWidth value={discountPrice} onChange={(e) => setDiscountPrice(e.target.value)} />
          </Box>


          {/* Rating Field */}
          <Box sx={{ mb: 2 }}>
            <Typography variant="subtitle1">Rating</Typography>
            <Rating name="product-rating" value={rating} onChange={(event, newValue) => setRating(newValue || 0)} />
          </Box>


          {/* Image URL Input and Add Button */}
          <Box sx={{ display: "flex", gap: 1, alignItems: "center", mb: 2 }}>
            <TextField label="Product Image URL" variant="outlined" fullWidth value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} />
            <Button variant="contained" color="primary" onClick={handleAddImage}>Add</Button>
          </Box>


          {/* Image Preview Section */}
          <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mt: 2 }}>
            {images.map((img, index) => (
              <img key={index} src={img} alt={`Product ${index}`} width="80" height="80" style={{ borderRadius: 8, objectFit: "cover" }} />
            ))}
          </Box>


          {/* Is Featured Dropdown */}
          <Box sx={{ mb: 2, mt: 2 }}>
            <TextField select label="Featured Product" variant="outlined" fullWidth value={isFeatured} onChange={(e) => setIsFeatured(e.target.value)} required>
              <MenuItem value="Yes">Yes</MenuItem>
              <MenuItem value="No">No</MenuItem>
            </TextField>
          </Box>


          <Button type="submit" variant="contained" color="primary" fullWidth disabled={loading}>
            {loading ? "Uploading..." : "Publish and View"}
          </Button>
        </form>
      </div>
    </div>
  );
};


export default ProductUpload;





