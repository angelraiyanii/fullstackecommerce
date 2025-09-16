import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";

const AddUser = () => {
  const [user, setUser] = useState({
    name: "",
    phone: "",
    email: "",
    role: "",
    profilePicture: null,
  });
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser((prevUser) => ({ ...prevUser, [name]: value }));
  };
  
  const handleFileChange = (e) => {
    setUser((prevUser) => ({ ...prevUser, profilePicture: e.target.files[0] }));
  };
  
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };
  
  const validatePhone = (phone) => {
    const phoneRegex = /^\d{10}$/;
    return phoneRegex.test(phone);
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    
    // Form validation
    if (user.name.length < 3) {
      setError("Full name must be at least 3 characters long");
      return;
    }
    
    if (!validateEmail(user.email)) {
      setError("Please enter a valid email address");
      return;
    }
    
    if (!validatePhone(user.phone)) {
      setError("Please enter a valid 10-digit phone number");
      return;
    }
    
    if (!user.role || user.role.trim() === "") {
      setError("Role is required");
      return;
    }
    
    if (!user.profilePicture) {
      setError("Profile picture is required");
      return;
    }
    
    const formData = new FormData();
    Object.keys(user).forEach((key) => {
      formData.append(key, user[key]);
    });
    
    try {
      const res = await fetch("http://localhost:5000/api/auth/users", {
        method: "POST",
        body: formData,
      });
      
      if (!res.ok) {
        const errorData = await res.json().catch(() => null);
        throw new Error(errorData?.message || "Failed to add user");
      }
      
      setSnackbarOpen(true);
      setTimeout(() => navigate("/users"), 2000);
    } catch (error) {
      console.error("Error adding user:", error);
      setError(error.message || "Failed to add user. Please try again.");
    }
  };
  
  return (
    <div className="right-content w-100">
      <br/>
      <br/>
      <h2>Add User</h2>
      {error && <Alert severity="error" style={{ marginBottom: "15px" }}>{error}</Alert>}
      <form onSubmit={handleSubmit}>
        <TextField 
          fullWidth 
          label="Full Name" 
          name="name" 
          value={user.name} 
          onChange={handleChange} 
          required 
          margin="normal"
          error={user.name.length > 0 && user.name.length < 3} 
          helperText={user.name.length > 0 && user.name.length < 3 ? "Name must be at least 3 characters" : ""}
        />
        <TextField 
          fullWidth 
          label="Phone" 
          name="phone" 
          value={user.phone} 
          onChange={handleChange} 
          required 
          margin="normal"
          error={user.phone.length > 0 && !validatePhone(user.phone)}
          helperText={user.phone.length > 0 && !validatePhone(user.phone) ? "Enter a valid 10-digit phone number" : ""}
          inputProps={{ inputMode: 'numeric', pattern: '[0-9]*' }}
        />
        <TextField 
          fullWidth 
          label="Email" 
          name="email" 
          type="email" 
          value={user.email} 
          onChange={handleChange} 
          required 
          margin="normal"
          error={user.email.length > 0 && !validateEmail(user.email)}
          helperText={user.email.length > 0 && !validateEmail(user.email) ? "Enter a valid email address" : ""}
        />
        <TextField 
          fullWidth 
          label="Role" 
          name="role" 
          value={user.role} 
          onChange={handleChange} 
          required 
          margin="normal" 
        />
        <input 
          type="file" 
          accept="image/*" 
          onChange={handleFileChange} 
          style={{ margin: "15px 0" }} 
        />
        <br />
        <Button type="submit" variant="contained" color="primary">
          Add User
        </Button>
      </form>
      <Snackbar open={snackbarOpen} autoHideDuration={3000} onClose={() => setSnackbarOpen(false)}>
        <Alert onClose={() => setSnackbarOpen(false)} severity="success">
          User added successfully!
        </Alert>
      </Snackbar>
    </div>
  );
};

export default AddUser;