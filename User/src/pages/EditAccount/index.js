import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from 'axios'; // Using axios directly for simplicity
import { useContext } from "react";
import { MyContext } from "../../App";


const EditAccount = () => {
  const { userId } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: ""
  });
  const [profileImage, setProfileImage] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);
    const {setisHeaderFooterShow } = useContext(MyContext);
  

  // API base URL
  const API_URL = 'http://localhost:5000/api';

  // Token checking function
  const checkToken = () => {
    const localToken = localStorage.getItem('userToken');
    const sessionToken = sessionStorage.getItem('userToken');
    
    // Check cookies
    let cookieToken = null;
    const cookies = document.cookie.split(';');
    for (let i = 0; i < cookies.length; i++) {
      const cookie = cookies[i].trim();
      if (cookie.startsWith('userToken=')) {
        cookieToken = cookie.substring('userToken='.length, cookie.length);
        break;
      }
    }
    
    // Check global variable
    const globalToken = window.userAuthToken;
    
    // Use the first available token
    const token = localToken || sessionToken || cookieToken || globalToken;
    
    if (!localToken && token) {
      localStorage.setItem('userToken', token);
    }
    
    return token;
  };

  useEffect(() => {
    const fetchUserData = async () => {
      // Verify token exists
      const token = checkToken();
      
      if (!token) {
        setError("Please sign in to edit your profile");
        setLoading(false);
        return;
      }

          // Hide header and footer on this page
  if (setisHeaderFooterShow) {
    setisHeaderFooterShow(false);
  }


      try {
        // Make a direct axios call instead of using the api instance
        const response = await axios.get(`${API_URL}/auth/user`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        
        if (response.data && response.data.user) {
          const userData = response.data.user;
          
          // Verify the user is editing their own account
          if (userData._id !== userId) {
            setError("You can only edit your own profile");
            setLoading(false);
            return;
          }
          
          setFormData({
            name: userData.name || "",
            email: userData.email || "",
            phone: userData.phone || ""
          });
          
          // Set profile image preview if exists
          if (userData.profilePicture) {
            // Fix the URL formation for profile picture
            let profilePicUrl;
            if (userData.profilePicture.startsWith('http')) {
              profilePicUrl = userData.profilePicture;
            } else {
              // Remove any leading slash to avoid double slashes
              const cleanPath = userData.profilePicture.replace(/^\/+/, '');
              profilePicUrl = `http://localhost:5000/${cleanPath}`;
            }
            console.log("Setting preview image:", profilePicUrl);
            setPreviewImage(profilePicUrl);
          }
        } else {
          setError("Could not retrieve user information");
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
        
        // If unauthorized, clear token and redirect
        if (error.response && error.response.status === 401) {
          localStorage.removeItem('userToken');
          sessionStorage.removeItem('userToken');
          document.cookie = 'userToken=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
          if (window.userAuthToken) delete window.userAuthToken;
          
          setError("Your session has expired. Please sign in again.");
        } else {
          setError("Failed to load profile information. Please try again.");
        }
      } finally {
        setLoading(false);
      }
    };
    
    fetchUserData();
  }, [userId]);

  // Handle form input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Handle profile image change
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfileImage(file);
      
      // Create preview URL
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMessage(null);
    
    // Verify token exists
    const token = checkToken();
    if (!token) {
      setError("Please sign in to update your profile");
      setLoading(false);
      return;
    }

    // Get the userInfo from localStorage as a backup
    let userInfo;
    try {
      userInfo = JSON.parse(localStorage.getItem('userInfo'));
    } catch (e) {
      console.error("Error parsing userInfo:", e);
    }

    // Use the ID from the stored user info if the URL param is missing
    const effectiveUserId = userId || (userInfo && userInfo._id);
    
    console.log("Using user ID for update:", effectiveUserId);
    
    if (!effectiveUserId) {
      setError("Could not determine user ID. Please try signing in again.");
      setLoading(false);
      return;
    }

    try {
      // Create form data for file upload
      const submitData = new FormData();
      submitData.append('name', formData.name);
      submitData.append('email', formData.email);
      submitData.append('phone', formData.phone || '');
      
      if (profileImage) {
        submitData.append('profilePicture', profileImage);
      }

      const response = await axios.put(
        `${API_URL}/auth/users/${effectiveUserId}`, 
        submitData, 
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'multipart/form-data'
          }
        }
      );
      
      
      setMessage("Profile updated successfully!");
      
      // Update token if returned
      if (response.data.token) {
        localStorage.setItem('userToken', response.data.token);
        sessionStorage.setItem('userToken', response.data.token);
        document.cookie = `userToken=${response.data.token}; path=/; max-age=86400`;
      }
      
      // Update user data in localStorage if available
      if (response.data.user) {
        localStorage.setItem('userInfo', JSON.stringify(response.data.user));
      }
      
      // Redirect after short delay
      setTimeout(() => {
        navigate('/myaccount');
      }, 2000);
      
    } catch (error) {
      console.error("Error updating profile:", error);
      if (error.response && error.response.data) {
        setError(error.response.data.message || "Failed to update profile");
      } else {
        setError("Network error. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  // Redirect after a short delay if not authenticated
  useEffect(() => {
    if (error === "Please sign in to edit your profile" || error === "Your session has expired. Please sign in again.") {
      const timer = setTimeout(() => {
        const returnUrl = encodeURIComponent(window.location.pathname);
        navigate(`/signIn?return_to=${returnUrl}`);
      }, 2000);
      
      return () => clearTimeout(timer);
    }
  }, [error, navigate]);

  if (loading && !formData.name) {
    return (
      <div className="container my-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3">Loading your profile information...</p>
      </div>
    );
  }

  return (
    <center>
    <div className="container my-5">
      <div className="card shadow-sm border-0 rounded-lg">
        <div className="card-header bg-primary text-white py-3">
          <h2 className="mb-0 text-center">Edit Profile</h2>
        </div>
        <div className="card-body p-4">
          {error && (
            <div className="alert alert-danger">{error}</div>
          )}
          
          {message && (
            <div className="alert alert-success">{message}</div>
          )}
          
          <form onSubmit={handleSubmit}>
            <div className="text-center mb-4">
              <div className="position-relative d-inline-block">
                {previewImage ? (
                  <img
                    src={previewImage}
                    alt="Profile Preview"
                    style={{ width: "150px", height: "150px", borderRadius: "50%", objectFit: "cover" }}
                    className="border shadow"
                    onError={(e) => {
                      console.log("Image failed to load");
                      e.target.src = "https://via.placeholder.com/150";
                    }}
                  />
                ) : (
                  <div
                    className="d-flex justify-content-center align-items-center bg-light"
                    style={{ width: "150px", height: "150px", borderRadius: "50%" }}
                  >
                    <i className="bi bi-person" style={{ fontSize: "3rem" }}></i>
                  </div>
                )}
                
                <div className="position-absolute bottom-0 end-0">
                  <label htmlFor="profilePicture" className="btn btn-sm btn-primary rounded-circle p-2" style={{ cursor: "pointer" }}>
                    <i className="bi bi-camera-fill"></i>
                  </label>
                  <input
                    type="file"
                    className="d-none"
                    id="profilePicture"
                    accept="image/*"
                    onChange={handleImageChange}
                  />
                </div>
              </div>
              
              <p className="text-muted small mt-2">Click the camera icon to change your profile picture</p>
            </div>
            
            <div className="row justify-content-center">
              <div className="col-md-8">
                <div className="mb-3">
                  <label htmlFor="name" className="form-label fw-bold">Full Name</label>
                  <input
                    type="text"
                    className="form-control form-control-lg"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Your full name"
                  />
                </div>
                
                <div className="mb-3">
                  <label htmlFor="email" className="form-label fw-bold">Email Address</label>
                  <input
                    type="email"
                    className="form-control form-control-lg"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="Your email address"
                  />
                </div>
                
                <div className="mb-4">
                  <label htmlFor="phone" className="form-label fw-bold">Phone Number</label>
                  <input
                    type="tel"
                    className="form-control form-control-lg"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Your phone number (optional)"
                  />
                </div>
                
                <div className="d-grid gap-2 d-md-flex justify-content-md-center mt-4">
                  <button 
                    type="submit" 
                    className="btn btn-primary btn-lg px-5" 
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        Saving...
                      </>
                    ) : "Save Changes"}
                  </button>
                  
                  <button 
                    type="button" 
                    className="btn btn-outline-secondary btn-lg px-5" 
                    onClick={() => navigate('/myaccount')}
                    disabled={loading}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
    </center>
  );
};

export default EditAccount;