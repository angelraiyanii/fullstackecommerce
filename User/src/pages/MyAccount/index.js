import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from '../../utils/axiosConfig';
import { useContext } from "react";
import { MyContext } from "../../App";

const MyAccount = () => {
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const { setisHeaderFooterShow } = useContext(MyContext);

  const navigate = useNavigate();

  // Enhanced token checking from multiple sources
  const checkToken = () => {
    // Try to get token from any available source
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
    
    console.log("MyAccount - Token check:", token ? "Present" : "Missing");
    
    if (token) {
      console.log("Token first 20 chars:", token.substring(0, 20));
      
      // Restore token to localStorage if it was found elsewhere
      if (!localToken && token) {
        console.log("Restoring token to localStorage");
        localStorage.setItem('userToken', token);
      }
    }
    
    return token;
  };

  useEffect(() => {
    // Hide header and footer on this page
    if (setisHeaderFooterShow) {
      setisHeaderFooterShow(false);
    }

    // Check for token in URL parameters first
    const params = new URLSearchParams(window.location.search);
    const urlToken = params.get('auth');
    
    if (urlToken) {
      console.log("Found token in URL, storing it");
      localStorage.setItem('userToken', urlToken);
      sessionStorage.setItem('userToken', urlToken);
      document.cookie = `userToken=${urlToken}; path=/; max-age=86400`;
      window.userAuthToken = urlToken;
      
      // Clean URL
      const url = new URL(window.location.href);
      url.searchParams.delete('auth');
      window.history.replaceState({}, document.title, url.toString());
    }
    
    const fetchUserData = async () => {
      // Verify token exists
      const token = checkToken();
      
      if (!token) {
        console.log("MyAccount - No token found, redirecting to login");
        setError("Please sign in to view your account");
        setLoading(false);
        return;
      }

      try {
        console.log("MyAccount - Fetching user data with token");
        
        // No need to add token manually as our interceptor handles this
        const response = await api.get('/auth/user');
        console.log("MyAccount - API Response:", response.data);
        
        if (response.data && response.data.user) {
          console.log("MyAccount - User data received:", response.data.user.name);
          setUser(response.data.user);
        } else {
          console.error("MyAccount - Invalid response format:", response.data);
          setError("Could not retrieve user information");
        }
      } catch (error) {
        console.error("MyAccount - Error fetching user data:", error.message);
        if (error.response) {
          console.error("Status:", error.response.status);
          console.error("Data:", error.response.data);
        }
        
        // If unauthorized, clear token and redirect
        if (error.response && error.response.status === 401) {
          // Clear token from all storage locations
          localStorage.removeItem('userToken');
          sessionStorage.removeItem('userToken');
          document.cookie = 'userToken=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
          if (window.userAuthToken) delete window.userAuthToken;
          
          setError("Your session has expired. Please sign in again.");
        } else {
          setError(`Failed to load account information: ${error.response?.status || error.message}`);
        }
      } finally {
        setLoading(false);
      }
    };
    
    fetchUserData();
  }, []);

  // Redirect after a short delay if not authenticated
  useEffect(() => {
    if (error === "Please sign in to view your account" || error === "Your session has expired. Please sign in again.") {
      const timer = setTimeout(() => {
        // Pass current URL as return_to parameter
        const returnUrl = encodeURIComponent(window.location.pathname);
        navigate(`/signIn?return_to=${returnUrl}`);
      }, 2000);
      
      return () => clearTimeout(timer);
    }
  }, [error, navigate]);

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
          {(error === "Please sign in to view your account" || error === "Your session has expired. Please sign in again.") && (
            <p>Redirecting to sign in page...</p>
          )}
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
 
  if (!user) {
    return (
      <div className="container my-5">
        <div className="alert alert-warning text-center">
          <p>No user data available. Please try signing in again.</p>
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
          <h2 className="mb-0">My Account</h2>
        </div>
        <div className="card-body text-center">
          <div className="mb-4">
            {user.profilePicture ? (
              <img
                src={`http://localhost:5000/${user.profilePicture.replace(/\\/g, "/")}`}
                alt="Profile"
                onError={(e) => {
                  console.log("Image load error, using default");
                  e.target.src = "http://localhost:5000/uploads/profile_pictures/profile.png";
                }}
                style={{ width: "200px", height: "200px", borderRadius: "50%", objectFit: "cover" }}
                className="border shadow-sm"
              />
            ) : (
              <div
                className="d-flex justify-content-center align-items-center bg-light"
                style={{ width: "200px", height: "200px", borderRadius: "50%", margin: "0 auto" }}
              >
                <p className="text-muted">No profile image</p>
              </div>
            )}
          </div>
         
          <div className="row justify-content-center">
            <div className="col-md-6">
              <table className="table">
                <tbody>
                  <tr>
                    <th>Name:</th>
                    <td>{user.name}</td>
                  </tr>
                  <tr>
                    <th>Email:</th>
                    <td>{user.email}</td>
                  </tr>
                  <tr>
                    <th>Phone:</th>
                    <td>{user.phone || "N/A"}</td>
                  </tr>
                  <tr>
                    <th>Role:</th>
                    <td>{user.role}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
         
          <button
            className="btn btn-primary mt-3"
            onClick={() => navigate(`/edit-account/${user._id}`)}
          >
            Edit Account
          </button>
          <button
            className="btn btn-warning mt-3 ms-2"
            onClick={() => navigate("/change-password")}
          >
            Change Password
          </button>

          {/* Logout Button */}
          <button
            className="btn btn-danger mt-3 ms-2"
            onClick={() => {
              // Clear token from all storage locations
              localStorage.removeItem('userToken');
              sessionStorage.removeItem('userToken');
              document.cookie = 'userToken=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
              if (window.userAuthToken) delete window.userAuthToken;
              
              navigate("/");
            }}
          >
            Logout
          </button>
 
        </div>
      </div>
    </div>
  );
};

export default MyAccount;