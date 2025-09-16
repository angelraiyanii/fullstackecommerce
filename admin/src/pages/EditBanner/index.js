import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

const EditBanner = () => {
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBanner = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/banners/${id}`);
        setPreviewUrl(`http://localhost:5000${res.data.imageUrl}`);
      } catch (error) {
        console.error("Error fetching banner", error);
        alert("Failed to load banner");
      }
    };

    fetchBanner();
  }, [id]);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      
      // Create preview URL
      const fileReader = new FileReader();
      fileReader.onload = () => {
        setPreviewUrl(fileReader.result);
      };
      fileReader.readAsDataURL(selectedFile);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!file && !previewUrl) {
      alert("Please select an image");
      return;
    }

    setLoading(true);
    const formData = new FormData();
    if (file) {
      formData.append("image", file); // Changed from "banner" to "image" to match backend
    }

    try {
      const response = await axios.put(`http://localhost:5000/api/banners/${id}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      console.log("Update response:", response.data);
      alert("Banner updated successfully");
      navigate("/bannerList");
    } catch (error) {
      console.error("Error updating banner:", error);
      alert("Failed to update banner: " + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">
      <div className="card p-4 shadow-lg">
        <h2 className="mb-4">Edit Banner</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="banner" className="form-label">
              Banner Image
            </label>
            <input
              type="file"
              className="form-control"
              id="banner"
              accept="image/*"
              onChange={handleFileChange}
            />
          </div>
          
          {previewUrl && (
            <div className="mb-3">
              <label className="form-label">Current Image</label>
              <div className="text-center">
                <img
                  src={previewUrl}
                  alt="Preview"
                  style={{ maxWidth: "300px", maxHeight: "200px" }}
                  className="img-thumbnail"
                />
              </div>
            </div>
          )}
          
          <div className="d-flex gap-2">
            <button 
              type="button" 
              className="btn btn-secondary flex-grow-1" 
              onClick={() => navigate("/bannerList")}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary flex-grow-1"
              disabled={loading}
            >
              {loading ? "Updating..." : "Update Banner"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditBanner;