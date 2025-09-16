import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from '../../utils/axiosConfig';
import { useContext } from "react";
import { MyContext } from "../../App";
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';

const EditAccount = () => {
  const { id } = useParams();
  const context = useContext(MyContext);
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "", // Will be disabled for editing
    profilePicture: null
  });

  const [preview, setPreview] = useState(null);
  const [currentProfilePicture, setCurrentProfilePicture] = useState("");
  
  const [formErrors, setFormErrors] = useState({
    name: "",
    phone: ""
  });

  // Hide sidebar and header
  useEffect(() => {
    if (context && context.setIsHideSidebarAndHeader) {
      context.setIsHideSidebarAndHeader(true);
    }
    
    return () => {
      if (context && context.setIsHideSidebarAndHeader) {
        context.setIsHideSidebarAndHeader(false);
      }
    };
  }, [context]);

  // Get token function
  const getToken = () => {
    return localStorage.getItem('userToken') || 
           sessionStorage.getItem('userToken') || 
           document.cookie.split(';').find(c => c.trim().startsWith('userToken='))?.split('=')[1] ||
           window.userAuthToken;
  };

  // Fetch user data
  useEffect(() => {
    const fetchUserData = async () => {
      const token = getToken();
      
      if (!token) {
        setError("Please sign in to edit your account");
        setLoading(false);
        return;
      }

      try {
        const config = {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        };
        
        const response = await api.get('/auth/user', config);
        
        if (response.data && response.data.user) {
          // Check if user is authorized to edit this profile
          if (response.data.user._id !== id) {
            setError("You are not authorized to edit this profile");
            setLoading(false);
            return;
          }
          
          setFormData({
            name: response.data.user.name,
            phone: response.data.user.phone || "",
            email: response.data.user.email
          });
          
          if (response.data.user.profilePicture) {
            setCurrentProfilePicture(`http://localhost:5000/${response.data.user.profilePicture.replace(/\\/g, "/")}`);
          }
        } else {
          setError("Could not retrieve user information");
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
        if (error.response && error.response.status === 401) {
          setError("Your session has expired. Please sign in again.");
        } else {
          setError("Failed to load account information. Please try again.");
        }
      } finally {
        setLoading(false);
      }
    };
    
    fetchUserData();
  }, [id]);

  // Validate form fields
  const validateField = (name, value) => {
    let error = "";
    
    if (name === "name") {
      if (!value) {
        error = "Name is required.";
      } else if (value.length < 3) {
        error = "Name must be at least 3 characters long.";
      } else if (!/^[a-zA-Z ]+$/.test(value)) {
        error = "Name must contain only letters.";
      }
    } else if (name === "phone") {
      if (!value) {
        error = "Phone number is required.";
      } else if (!/^\d{10}$/.test(value)) {
        error = "Phone number must be 10 digits.";
      }
    }
    
    return error;
  };

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setFormErrors({ ...formErrors, [name]: validateField(name, value) });
  };

  // Handle profile picture change
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({ ...formData, profilePicture: file });
      
      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate form
    let newErrors = {};
    Object.keys(formData).forEach(field => {
      if (field !== "email" && field !== "profilePicture") {
        const error = validateField(field, formData[field]);
        if (error) newErrors[field] = error;
      }
    });
    
    if (Object.keys(newErrors).length > 0) {
      setFormErrors(newErrors);
      return;
    }
    
    // Submit form data
    try {
      const token = getToken();
      
      if (!token) {
        setError("Your session has expired. Please sign in again.");
        return;
      }
      
      const data = new FormData();
      data.append("name", formData.name);
      data.append("phone", formData.phone);
      // Don't append email as it shouldn't be editable
      
      if (formData.profilePicture) {
        data.append("profilePicture", formData.profilePicture);
      }
      
      const response = await api.put(`/auth/users/${id}`, data, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      });
      
      if (response.data && response.data.token) {
        // Update token
        localStorage.setItem('userToken', response.data.token);
        alert("Profile updated successfully!");
        navigate("/myAccount");
      } else {
        alert("Profile updated, but session token was not refreshed.");
        navigate("/myAccount");
      }
    } catch (error) {
      console.error("Error updating profile:", error);
      if (error.response) {
        alert(`Error: ${error.response.data.message || "Failed to update profile"}`);
      } else {
        alert("Network error. Please try again.");
      }
    }
  };

  if (loading) {
    return (
      <div className="container my-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3">Loading your account information...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container my-5">
        <div className="alert alert-danger text-center">
          <p>{error}</p>
          <button
            className="btn btn-primary mt-3"
            onClick={() => navigate("/signIn")}
          >
            Go to Sign In
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container my-5">
      <div className="card shadow">
        <div className="card-header bg-primary text-white">
          <h2 className="mb-0">Edit Profile</h2>
        </div>
        
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="text-center mb-4">
              {/* Profile Picture Display and Upload */}
              <div className="position-relative" style={{ width: '200px', height: '200px', margin: '0 auto' }}>
                <img
                  src={preview || currentProfilePicture || "http://localhost:5000/uploads/profile_pictures/profile.png"}
                  alt="Profile Preview"
                  style={{ width: '200px', height: '200px', borderRadius: '50%', objectFit: 'cover' }}
                  className="border shadow-sm"
                />
                <div 
                  className="position-absolute bottom-0 end-0 bg-primary text-white rounded-circle p-2"
                  style={{ cursor: 'pointer' }}
                  onClick={() => document.getElementById('profilePictureInput').click()}
                >
                  <i className="fas fa-camera"></i>
                </div>
              </div>
              
              <input
                type="file"
                id="profilePictureInput"
                onChange={handleFileChange}
                className="d-none"
                accept="image/*"
              />
              
              <button 
                type="button" 
                className="btn btn-sm btn-outline-secondary mt-2"
                onClick={() => document.getElementById('profilePictureInput').click()}
              >
                Change Profile Picture
              </button>
            </div>
            
            <div className="row mb-3">
              <div className="col-md-6 mb-3">
                <TextField
                  label="Name"
                  name="name"
                  variant="outlined"
                  fullWidth
                  value={formData.name}
                  onChange={handleChange}
                  error={!!formErrors.name}
                  helperText={formErrors.name}
                  required
                />
              </div>
              
              <div className="col-md-6 mb-3">
                <TextField
                  label="Phone Number"
                  name="phone"
                  variant="outlined"
                  fullWidth
                  value={formData.phone}
                  onChange={handleChange}
                  error={!!formErrors.phone}
                  helperText={formErrors.phone}
                  required
                />
              </div>
            </div>
            
            <div className="mb-4">
              <TextField
                label="Email"
                name="email"
                variant="outlined"
                fullWidth
                value={formData.email}
                disabled
                helperText="Email cannot be changed"
              />
            </div>
            
            <div className="d-flex justify-content-between">
              <Button 
                variant="contained" 
                color="primary" 
                type="submit"
              >
                Save Changes
              </Button>
              
              <Button 
                variant="outlined" 
                color="secondary"
                onClick={() => navigate('/myAccount')}
              >
                Cancel
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditAccount;