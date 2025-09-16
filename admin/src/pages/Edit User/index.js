import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const EditUser = () => {
  const navigate = useNavigate();

  // State for user data
  const [user, setUser] = useState({
    name: "",
    email: "",
    role: "",
    status: "",
  });

  // State for validation errors
  const [errors, setErrors] = useState({});

  // Validation function
  const validateField = (name, value) => {
    let error = "";
    if (name === "name") {
      if (!value) error = "Name is required.";
      else if (value.length < 3) error = "Name must be at least 3 characters.";
      else if (!/^[a-zA-Z ]+$/.test(value)) error = "Name must contain only letters and spaces.";
    } else if (name === "email") {
      if (!value) error = "Email is required.";
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) error = "Invalid email format.";
    } else if (name === "role") {
      if (!value) error = "Role is required.";
    } else if (name === "status") {
      if (!value) error = "Status is required.";
    }
    return error;
  };

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
    setErrors({ ...errors, [name]: validateField(name, value) });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    let formErrors = {};
    Object.keys(user).forEach((field) => {
      const error = validateField(field, user[field]);
      if (error) formErrors[field] = error;
    });

    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }

    alert("User updated successfully!");
    navigate("/user-list");
  };

  return (
    <div className="edit-user-container">
      <h2>Edit User</h2>
      <form onSubmit={handleSubmit} className="edit-user-form">
        <label>Name:</label>
        <input type="text" name="name" value={user.name} onChange={handleChange} />
        {errors.name && <div className="error">{errors.name}</div>}

        <label>Email:</label>
        <input type="email" name="email" value={user.email} onChange={handleChange} />
        {errors.email && <div className="error">{errors.email}</div>}

        <label>Role:</label>
        <select name="role" value={user.role} onChange={handleChange}>
          <option value="">Select</option>
          <option value="Admin">Admin</option>
          <option value="User">User</option>
          <option value="Editor">Editor</option>
        </select>
        {errors.role && <div className="error">{errors.role}</div>}

        <label>Status:</label>
        <select name="status" value={user.status} onChange={handleChange}>
          <option value="">Select</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
        {errors.status && <div className="error">{errors.status}</div>}

        <div className="button-group">
          <button type="submit" className="save-button">Save User</button>
          <Link to="/users" className="cancel-button">Cancel</Link>
        </div>
      </form>
    </div>
  );
};

export default EditUser;
