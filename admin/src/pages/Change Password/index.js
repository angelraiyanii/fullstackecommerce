import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { MyContext } from "../../App";
import api from '../../utils/axiosConfig';

const ChangePassword = () => {
  const [formData, setFormData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [loading, setLoading] = useState(false);
  const { setisHeaderFooterShow } = useContext(MyContext);
  const navigate = useNavigate();

  // Check if user is authenticated
  useEffect(() => {
    // Hide header and footer on this page if needed
    if (setisHeaderFooterShow) {
      setisHeaderFooterShow(false);
    }

    // Verify token exists using the same token check as in MyAccount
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
      return localToken || sessionToken || cookieToken || globalToken;
    };

    const token = checkToken();
    if (!token) {
      console.log("ChangePassword - No token found, redirecting to login");
      setError("Please sign in to change your password");
      // Redirect after a short delay
      const timer = setTimeout(() => {
        const returnUrl = encodeURIComponent(window.location.pathname);
        navigate(`/signIn?return_to=${returnUrl}`);
      }, 2000);
      
      return () => clearTimeout(timer);
    }
  }, [navigate, setisHeaderFooterShow]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    
    // Clear any previous error/success messages when user starts typing
    setError(null);
    setSuccess(null);
  };

  const validateForm = () => {
    // Password validation
    if (formData.newPassword.length < 8) {
      setError("New password must be at least 8 characters long");
      return false;
    }

    // Password strength check (at least one number and one special character)
    const hasNumber = /\d/.test(formData.newPassword);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(formData.newPassword);
    
    if (!hasNumber || !hasSpecialChar) {
      setError("Password must contain at least one number and one special character");
      return false;
    }

    // Password match check
    if (formData.newPassword !== formData.confirmPassword) {
      setError("New passwords do not match");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate form
    if (!validateForm()) {
      return;
    }
    
    setLoading(true);
    
    try {
      const token = localStorage.getItem('userToken');
      
      const response = await api.post('/auth/change-password', 
        {
          currentPassword: formData.currentPassword,
          newPassword: formData.newPassword
        },
        {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        }
      );
      
      console.log("Password change response:", response.data);
      
      if (response.data.success) {
        setSuccess("Password changed successfully!");
        setFormData({
          currentPassword: "",
          newPassword: "",
          confirmPassword: ""
        });
        
        // Redirect to account page after 2 seconds
        setTimeout(() => {
          navigate("/myaccount");
        }, 2000);
      } else {
        setError(response.data.message || "Failed to change password");
      }
    } catch (err) {
      console.error("Change password error:", err);
      
      if (err.response && err.response.data) {
        setError(err.response.data.message || "An error occurred while changing password");
      } else {
        setError("Network error. Please try again");
      }
      
      // If unauthorized, redirect to login
      if (err.response && err.response.status === 401) {
        localStorage.removeItem('userToken');
        sessionStorage.removeItem('userToken');
        setTimeout(() => {
          navigate("/signIn");
        }, 2000);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container my-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow">
            <div className="card-header bg-primary text-white">
              <h2 className="mb-0">Change Password</h2>
            </div>
            <div className="card-body">
              {error && (
                <div className="alert alert-danger">{error}</div>
              )}
              
              {success && (
                <div className="alert alert-success">
                  {success}
                  <div className="mt-2">Redirecting to your account...</div>
                </div>
              )}
              
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="currentPassword" className="form-label">Current Password</label>
                  <input
                    type="password"
                    className="form-control"
                    id="currentPassword"
                    name="currentPassword"
                    value={formData.currentPassword}
                    onChange={handleChange}
                    required
                  />
                </div>
                
                <div className="mb-3">
                  <label htmlFor="newPassword" className="form-label">New Password</label>
                  <input
                    type="password"
                    className="form-control"
                    id="newPassword"
                    name="newPassword"
                    value={formData.newPassword}
                    onChange={handleChange}
                    required
                    minLength="8"
                  />
                  <small className="text-muted">
                    Password must be at least 8 characters and include numbers and special characters
                  </small>
                </div>
                
                <div className="mb-3">
                  <label htmlFor="confirmPassword" className="form-label">Confirm New Password</label>
                  <input
                    type="password"
                    className="form-control"
                    id="confirmPassword"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                  />
                </div>
                
                <div className="d-grid gap-2">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        Processing...
                      </>
                    ) : "Change Password"}
                  </button>
                  
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() => navigate("/myaccount")}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChangePassword;