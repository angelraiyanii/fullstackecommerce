import React, { useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";

const AddBanner = () => {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!image) {
      alert("Please select an image");
      return;
    }
    
    setLoading(true);
    const formData = new FormData();
    formData.append("image", image);
    
    try {
      await axios.post("http://localhost:5000/api/banners", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert("Banner uploaded successfully");
      navigate("/bannerList"); // Navigate to the banner list page
    } catch (error) {
      console.error("Error uploading banner", error);
      alert("Failed to upload banner");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">
      <div className="card p-4 shadow-lg">
        <h3 className="text-center mb-4">Add Banner</h3>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Banner Image *</label>
            <input
              type="file"
              className="form-control"
              accept="image/*"
              onChange={handleImageChange}
              required
            />
          </div>
          {preview && (
            <div className="text-center mb-3">
              <img
                src={preview}
                alt="Preview"
                style={{ width: "200px", borderRadius: "8px" }}
              />
            </div>
          )}
          <div className="d-flex justify-content-between">
            <button 
              type="button" 
              className="btn btn-secondary" 
              onClick={() => navigate("/bannerList")}
            >
              CANCEL
            </button>
            <button 
              type="submit" 
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? "UPLOADING..." : "ADD BANNER"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddBanner;