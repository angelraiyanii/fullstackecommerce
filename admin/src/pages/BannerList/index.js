import React, { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import { FaEdit, FaTrash } from "react-icons/fa";
import { Link } from "react-router-dom";

const BannerList = () => {
  const [banners, setBanners] = useState([]);
  
  useEffect(() => {
    fetchBanners();
  }, []);
  
  const fetchBanners = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/banners");
      setBanners(res.data);
    } catch (error) {
      console.error("Error fetching banners", error);
    }
  };
  
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this banner?")) {
      try {
        await axios.delete(`http://localhost:5000/api/banners/${id}`);
        setBanners(banners.filter((banner) => banner._id !== id));
        alert("Banner deleted successfully");
      } catch (error) {
        console.error("Error deleting banner", error);
        alert("Failed to delete banner");
      }
    }
  };
  
  return (
    <div className="container mt-4">
      <br/>
      <br/>
      <h2 className="mb-3">Banner List</h2>
      <Link to="/addBanner"><button className="btn btn-primary mb-3">Add Banner</button></Link>
      
      <div style={{ 
        maxHeight: "500px", 
        overflowY: "auto",
        border: "1px solid #dee2e6",
        borderRadius: "0.25rem",
      }}>
        <table className="table table-bordered table-striped mb-0">
          <thead className="bg-primary text-white sticky-top">
            <tr>
              <th>Image</th>
              <th className="text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {banners.map((banner) => (
              <tr key={banner._id}>
                <td className="text-center">
                  <img src={`http://localhost:5000${banner.imageUrl}`} alt="Banner" style={{ width: "80px", height: "80px", objectFit: "cover" }} />
                </td>
                <td className="text-center">
                  <Link to={`/editBanner/${banner._id}`} className="btn btn-warning me-2">
                    <FaEdit />
                  </Link>
                  &nbsp;
                  &nbsp;
                  <button className="btn btn-danger" onClick={() => handleDelete(banner._id)}>
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {banners.length === 0 && (
        <div className="alert alert-info mt-3">No banners found</div>
      )}
    </div>
  );
};

export default BannerList;