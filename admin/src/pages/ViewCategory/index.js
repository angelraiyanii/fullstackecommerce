import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Button } from "@mui/material";

const ViewCategory = () => {
  const { id } = useParams();
  const [category, setCategory] = useState(null);

  useEffect(() => {
    fetchCategory();
  }, []);

  const fetchCategory = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/categories/${id}`);
      const data = await res.json();
      setCategory(data);
    } catch (error) {
      console.error("Error fetching category:", error);
    }
  };

  if (!category) {
    return <div className="p-5 text-center">Loading...</div>;
  }

  return (
    <div className="container py-4">
      <br/>
      <br/>
      <h2 className="mb-3">Category Details</h2>
      <hr />

      <div className="mb-3">
        <strong>UID:</strong> {category._id}
      </div>

      <div className="mb-3">
        <strong>Name:</strong> {category.name}
      </div>

      <div className="mb-3">
        <strong>Color:</strong>{" "}
        <span
          style={{
            backgroundColor: category.color,
            padding: "5px 10px",
            borderRadius: "5px",
            color: "#fff",
          }}
        >
          {category.color}
        </span>
      </div>

      <div className="mb-4">
        <strong>Image:</strong>
        <br />
        {category.images?.length > 0 ? (
          <img
            src={`http://localhost:5000/${category.images[0].replace(/\\/g, "/")}`}
            alt={category.name}
            style={{
              width: "150px",
              height: "150px",
              objectFit: "cover",
              borderRadius: "8px",
              marginTop: "10px",
            }}
          />
        ) : (
          <div style={{ marginTop: "10px" }}>No Image</div>
        )}
      </div>

      <Link to="/category">
        <Button variant="contained" color="primary">
          Back to Category List
        </Button>
      </Link>
    </div>
  );
};

export default ViewCategory;
