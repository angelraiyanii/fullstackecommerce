import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { TextField, Button, Box, Typography } from "@mui/material";


const AddCategory = () => {
  const navigate = useNavigate();
  const [categoryName, setCategoryName] = useState("");
  const [color, setColor] = useState("");
  const [selectedImages, setSelectedImages] = useState([]);
  const [loading, setLoading] = useState(false);


  const apiUrl = process.env.REACT_APP_API_URL || "http://localhost:5000/api";


  const handleImageUpload = (e) => {
    setSelectedImages([...selectedImages, ...e.target.files]);
  };


  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);


    if (selectedImages.length === 0) {
      alert("Please add at least one product image.");
      setLoading(false);
      return;
    }


    const formData = new FormData();
    formData.append("name", categoryName);
    formData.append("color", color);


    selectedImages.forEach((file) => {
      formData.append("CategoryImage", file); // ✅ Fix: Correct key name
    });


    try {
      console.log("Sending FormData to:", `${apiUrl}/categories`);
      const response = await axios.post(`${apiUrl}/categories`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });


      alert("Category uploaded successfully!");
      navigate("/category");
    } catch (error) {
      console.error("Error uploading category:", error.response?.data || error.message);
      alert(error.response?.data?.message || "Error uploading category");
    }
   
    setLoading(false);
  };


  return (
    <div className="right-content w-100">
      <div className="card shadow border-0 w-100 p-4">
        <Typography variant="h6" gutterBottom>Add Category</Typography>
        <form onSubmit={handleFormSubmit}>
          <Box sx={{ mb: 2 }}>
            <TextField label="Category Name" variant="outlined" fullWidth value={categoryName} onChange={(e) => setCategoryName(e.target.value)} required />
          </Box>
          <Box sx={{ mb: 2 }}>
            <TextField label="Color" variant="outlined" fullWidth value={color} onChange={(e) => setColor(e.target.value)} required />
          </Box>
          <Box sx={{ mb: 2 }}>
            <input type="file" multiple accept="image/*" onChange={handleImageUpload} />
          </Box>
          <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mt: 2 }}>
            {selectedImages.map((img, index) => (
              <img key={index} src={URL.createObjectURL(img)} alt={`Category ${index}`} width="80" height="80" style={{ borderRadius: 8, objectFit: "cover" }} />
            ))}
          </Box>
          <Button type="submit" variant="contained" color="primary" fullWidth disabled={loading}>
            {loading ? "Adding..." : "Add Category"}
          </Button>
        </form>
      </div>
    </div>
  );
};


export default AddCategory;





