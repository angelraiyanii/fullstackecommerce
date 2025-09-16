import axios from 'axios';

// Function to get token from any available source
const getToken = () => {
  // Check multiple sources
  let token = localStorage.getItem('userToken');
  
  // Check sessionStorage if not in localStorage
  if (!token) {
    token = sessionStorage.getItem('userToken');
  }
  
  // Check cookies if not in sessionStorage
  if (!token) {
    const cookies = document.cookie.split(';');
    for (let i = 0; i < cookies.length; i++) {
      const cookie = cookies[i].trim();
      if (cookie.startsWith('userToken=')) {
        token = cookie.substring('userToken='.length, cookie.length);
        break;
      }
    }
  }
  
  // Check global variable as last resort
  if (!token && window.userAuthToken) {
    token = window.userAuthToken;
  }
  
  // If found in alternative source, restore to localStorage
  if (token && !localStorage.getItem('userToken')) {
    console.log("Restoring token to localStorage from alternative source");
    try {
      localStorage.setItem('userToken', token);
    } catch (e) {
      console.error("Failed to restore token to localStorage:", e);
    }
  }
  
  return token;
};

// Create axios instance with base URL
const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add request interceptor to include token in all requests
api.interceptors.request.use(
  (config) => {
    // Try to get token from any source
    const token = getToken();
    
    if (token) {
      console.log(`Using token for ${config.url}: ${token.substring(0, 10)}...`);
      config.headers['Authorization'] = `Bearer ${token}`;
    } else {
      console.log(`No token available for request to: ${config.url}`);
    }
    
    return config;
  },
  (error) => {
    console.error("Request interceptor error:", error);
    return Promise.reject(error);
  }
);

// Add response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error("API Error:", error.message);
    
    // Check for auth errors
    if (error.response && error.response.status === 401) {
      const currentPath = window.location.pathname.toLowerCase();
      if (!currentPath.includes('signin') && !currentPath.includes('login')) {
        console.warn("Authorization error - redirecting to login");
        window.location.href = '/signIn';
      }
    }
    
    return Promise.reject(error);
  }
);

export default api;