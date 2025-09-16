import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const EditProduct = () => {
  const navigate = useNavigate();
  const [product, setProduct] = useState({
    name: "",
    description: "",
    regularPrice: "",
    discountPrice: "",
    stock: "",
    brand: "",
    category: "",
  });
  const [errors, setErrors] = useState({});

  const validateField = (name, value) => {
    let error = "";
    if (name === "name" || name === "brand" || name === "category") {
      if (!value) {
        error = `${name} is required.`;
      } else if (value.length < 3) {
        error = `${name} must be at least 3 characters.`;
      } else if (!/^[a-zA-Z ]+$/.test(value)) {
        error = `${name} must contain only letters and spaces.`;
      }
    } else if (name === "description") {
      if (!value) {
        error = "Description is required.";
      } else if (value.length < 10) {
        error = "Description must be at least 10 characters long.";
      }
    } else if (name === "regularPrice") {
      if (!value) {
        error = "Regular Price is required.";
      } else if (parseFloat(value) <= 0) {
        error = "Regular Price must be a positive number.";
      }
    } else if (name === "discountPrice") {
      if (value && parseFloat(value) >= parseFloat(product.regularPrice)) {
        error = "Discount Price must be less than Regular Price.";
      }
    } else if (name === "stock") {
      if (!value) {
        error = "Stock status is required.";
      }
    }
    return error;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct({ ...product, [name]: value });
    setErrors({ ...errors, [name]: validateField(name, value) });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let formErrors = {};
    Object.keys(product).forEach((field) => {
      const error = validateField(field, product[field]);
      if (error) formErrors[field] = error;
    });

    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }

    alert("Product updated successfully!");
    navigate("/product-list");
  };

  return (
    <div className="edit-product-container">
      <h2>Edit Product</h2>
      <form onSubmit={handleSubmit} className="edit-product-form">
        <label>Product Name:</label>
        <input type="text" name="name" value={product.name} onChange={handleChange} />
        {errors.name && <div className="error">{errors.name}</div>}

        <label>Description:</label>
        <textarea name="description" value={product.description} onChange={handleChange}></textarea>
        {errors.description && <div className="error">{errors.description}</div>}

        <label>Regular Price:</label>
        <input type="number" name="regularPrice" value={product.regularPrice} onChange={handleChange} />
        {errors.regularPrice && <div className="error">{errors.regularPrice}</div>}

        

        <label>Stock Status:</label>
        <select name="stock" value={product.stock} onChange={handleChange}>
          <option value="">Select</option>
          <option value="Available">Available</option>
          <option value="Out of Stock">Out of Stock</option>
        </select>
        {errors.stock && <div className="error">{errors.stock}</div>}

        <label>Brand:</label>
        <input type="text" name="brand" value={product.brand} onChange={handleChange} />
        {errors.brand && <div className="error">{errors.brand}</div>}

        

        <button type="submit" className="save-button">Save Product</button>
        <button type="button" className="cancel-button" onClick={() => navigate("/product-list")}>
          Cancel
        </button>
      </form>
    </div>
  );
};

export default EditProduct;